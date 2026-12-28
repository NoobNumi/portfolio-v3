"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

const OFFSET = 90; // room for the fixed nav bar above a section heading

// Smooth, weighted scrolling (Lenis) + respects the OS "reduce motion" setting.
export default function SmoothScroll({ children }) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)");
    let lenis = null;
    let raf = 0;

    const start = () => {
      // Section links are handled below, not by Lenis: on iPhones Lenis and
      // Safari's own jump to the #section fought, and the page snapped back.
      lenis = new Lenis({ lerp: 0.1, anchors: false });
      window.__lenis = lenis; // lets the video player pause page scrolling
      const loop = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
      window.__lenis = null;
    };
    const onChange = () => (media.matches ? stop() : start());

    // Scroll to a section (or the top). Mouse and trackpad get Lenis's glide;
    // touch screens use the browser's own smooth scroll, which iOS handles well.
    const goTo = (el) => {
      const top = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - OFFSET) : 0;
      if (lenis && !touch.matches) lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: media.matches ? "auto" : "smooth" });
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href").slice(1));
      const el = id && id !== "top" ? document.getElementById(id) : null;
      if (id && id !== "top" && !el) return;
      e.preventDefault();
      goTo(el);
      if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
      // The skip link moves keyboard focus too, not just the view.
      if (el && el.tabIndex === -1) el.focus({ preventScroll: true });
    };

    // Back / Forward between sections: the address changes, so follow it.
    const onPop = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      goTo(id && id !== "top" ? document.getElementById(id) : null);
    };

    if (!media.matches) start();
    media.addEventListener("change", onChange);
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      media.removeEventListener("change", onChange);
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      stop();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
