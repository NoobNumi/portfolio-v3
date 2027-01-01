"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { nav, site, socials } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";
import { btnDark, btnSm, cx, iconBtn } from "./ui";

const menuLine = "block h-0.5 w-4 rounded-[2px] bg-current transition-transform duration-300 ease-soft";

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [open, setOpen] = useState(false);
  const stackRef = useRef(null);
  const menuBtnRef = useRef(null);
  const openedAtY = useRef(0);

  // The bar is always on screen; once the page scrolls it tucks closer to the
  // top and gets a frosted background.
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
    // Scrolling the page closes the phone menu: a real scroll, not the last
    // few pixels of a section jump that is still settling.
    if (open && Math.abs(y - openedAtY.current) > 60) setOpen(false);
  });

  // Close the phone menu with Escape or a tap outside it.
  useEffect(() => {
    if (!open) return;
    openedAtY.current = window.scrollY;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtnRef.current?.focus();
    };
    const onDown = (e) => {
      if (!stackRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const github = socials.find((s) => s.name === "GitHub");
  const linkedin = socials.find((s) => s.name === "LinkedIn");

  return (
    <motion.div
      className={cx(
        "nav-wrap pointer-events-none fixed inset-x-0 z-50 flex justify-center px-7 transition-[top] duration-[400ms] ease-soft sm:px-10",
        scrolled ? "top-3" : "top-7 sm:top-9"
      )}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="pointer-events-none flex w-full max-w-[1328px] flex-col gap-2" ref={stackRef}>
      <header
        className={cx(
          "nav pointer-events-auto flex w-full items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr] rounded-full py-2.5 pr-2.5 pl-[22px] md:pl-2.5 transition-[background-color,box-shadow,backdrop-filter] duration-[400ms] ease-soft",
          (scrolled || open) && "bg-panel/80 shadow-[0_8px_30px_-12px_rgba(20,20,30,0.2)] backdrop-blur-[14px] backdrop-saturate-[1.4]"
        )}
      >
        <a href="#top" className="inline-flex justify-self-start items-baseline md:ml-3 text-[24px] leading-none font-bold tracking-[-0.04em]" aria-label={`${site.short}, back to top`}>
          Nin<span className="text-logo-dot">.</span>
        </a>

        <nav aria-label="Primary" className="nav-links hidden gap-1 text-[14px] font-medium md:flex" onMouseLeave={() => setHovered(null)}>
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="relative isolate rounded-full px-3.5 py-2.5" onMouseEnter={() => setHovered(item.href)}>
              {hovered === item.href && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 -z-10 rounded-full bg-card"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <ThemeToggle className="hidden bg-card shadow-soft md:inline-flex" />
          <a className={cx(iconBtn, "hidden bg-card shadow-soft md:inline-flex")} href={github.href} aria-label="GitHub" target="_blank" rel="noreferrer">
            <GitHubIcon />
          </a>
          <a className={cx(iconBtn, "hidden bg-card shadow-soft md:inline-flex")} href={linkedin.href} aria-label="LinkedIn" target="_blank" rel="noreferrer">
            <LinkedInIcon />
          </a>
          <a className={cx(btnSm, btnDark)} href={site.cv} target="_blank" rel="noreferrer">
            View CV
          </a>
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn relative inline-flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full bg-card p-0 text-ink shadow-soft md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={cx(menuLine, open && "translate-y-[3.5px] rotate-45")} />
            <span className={cx(menuLine, open && "-translate-y-[3.5px] -rotate-45")} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="pointer-events-auto origin-top-right rounded-card bg-card p-2.5 shadow-[0_18px_50px_-16px_rgba(20,20,30,0.35)] md:hidden"
            aria-label="Menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <ul>
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.3 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center justify-between rounded-inner px-4 text-[22px] font-semibold tracking-[-0.03em] focus-visible:bg-chip active:bg-chip"
                  >
                    {item.label}
                    <span className="text-[18px] text-muted" aria-hidden="true">→</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-1.5 flex gap-2 border-t border-line px-4 pt-3 pb-2">
              <a className={cx(iconBtn, "inline-flex bg-chip")} href={github.href} aria-label="GitHub" target="_blank" rel="noreferrer">
                <GitHubIcon />
              </a>
              <a className={cx(iconBtn, "inline-flex bg-chip")} href={linkedin.href} aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <LinkedInIcon />
              </a>
              {/* The phone bar has no room for it, so the switch lives here */}
              <ThemeToggle className="ml-auto inline-flex bg-chip" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      </div>
    </motion.div>
  );
}
