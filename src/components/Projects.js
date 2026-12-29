"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { projects } from "@/data/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { btn, btnDark, card, cx, linkArrow, linkArrowIcon, pill, tag, toneSoft } from "./ui";

export default function Projects() {
  return (
    <section id="projects" className="pt-28">
      <SectionHead
        eyebrow="Projects"
        title="A closer look at"
        accent="the work."
        text="Hover a screenshot for a quick preview, or press Watch demo for the full video."
      />
      <div className="flex flex-col gap-5">
        {projects.map((p, i) => (
          <Reveal key={p.name}>
            <ProjectCard project={p} featured flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, featured = false, flip = false }) {
  const [watching, setWatching] = useState(false);
  return (
    <article
      className={cx(
        "project flex flex-col gap-10 p-4 shadow-card sm:p-5",
        card,
        flip ? "lg:flex-row-reverse" : "lg:flex-row"
      )}
    >
      <ProjectMedia project={project} onWatch={() => setWatching(true)} />
      {watching && <VideoModal project={project} onClose={() => setWatching(false)} />}
      <div className="flex flex-1 flex-col gap-3.5 px-2 pt-2 pb-1 lg:px-3 lg:py-4">
        <div className="flex flex-wrap gap-2">
          <span className={cx(tag, "inline-block", toneSoft[project.tone])}>{project.type}</span>
          {project.status && (
            <span className={cx(tag, "tag-status inline-flex items-center gap-[7px] bg-chip text-ink")}>
              <span className="size-[7px] rounded-full bg-[#e0a100] shadow-[0_0_0_3px_rgba(224,161,0,0.18)]" aria-hidden="true" />
              {project.status}
            </span>
          )}
          {project.privateRepo && (
            <span className={cx(tag, "tag-private inline-flex items-center gap-1.5 bg-ink text-on-ink")} title="The code lives in a private repository">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Private repo
            </span>
          )}
        </div>
        <h3 className="text-[clamp(26px,2.4vw,38px)] leading-[1.06] font-semibold tracking-[-0.045em]">{project.name}</h3>
        <p className="text-ink-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className={pill}>{t}</span>
          ))}
        </div>
        {project.links.length > 0 && <div className="mt-auto flex flex-wrap items-center gap-4">
          {project.links.map((l, i) =>
            i === 0 && featured ? (
              <a key={l.href} className={cx(btn, btnDark)} href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ) : (
              <a key={l.href} className={linkArrow} href={l.href} target="_blank" rel="noreferrer">
                {l.label} <span className={linkArrowIcon} aria-hidden="true">→</span>
              </a>
            )
          )}
        </div>}
      </div>
    </article>
  );
}

// Screenshot that swaps to the preview video (or a second screen) on
// hover, with a round cursor label that follows the pointer.
function ProjectMedia({ project, onWatch }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 400, damping: 35 });
  const y = useSpring(useMotionValue(0), { stiffness: 400, damping: 35 });

  // The cover image is the video's frame at `start`, so playback always
  // begins (and rewinds) there and the switch from cover to video is seamless.
  const start = project.videoStart ?? 0;
  const enter = (e) => {
    move(e, true);
    setActive(true);
    const v = videoRef.current;
    if (!v) return;
    if (v.currentTime < start) v.currentTime = start;
    v.play().catch(() => {});
  };
  const leave = () => {
    setActive(false);
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = start;
  };
  const move = (e, jump = false) => {
    const r = ref.current.getBoundingClientRect();
    const nx = e.clientX - r.left;
    const ny = e.clientY - r.top;
    if (jump) {
      x.jump(nx);
      y.jump(ny);
    } else {
      x.set(nx);
      y.set(ny);
    }
  };

  return (
    <div
      ref={ref}
      className={cx(
        // "media" and "playing" are hooks for the tests
        "media group relative overflow-hidden rounded-inner bg-media lg:flex-[1.6_1_0] [@media(hover:hover)]:cursor-none",
        // recordings are 16:9, so they get a 16:9 frame and nothing is cropped
        project.video ? "aspect-video" : "aspect-[16/10]",
        active && "playing"
      )}
      onPointerEnter={(e) => e.pointerType === "mouse" && enter(e)}
      onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
      onPointerMove={(e) => e.pointerType === "mouse" && move(e)}
      onClick={() => {
        // Phones can't hover, so a tap (or a click on desktop) opens the full player.
        if (!project.video) return;
        leave();
        onWatch();
      }}
    >
      <Image
        src={project.image}
        alt={`${project.name} screenshot`}
        fill
        sizes="(max-width: 900px) 100vw, 800px"
        className={
          project.video
            ? "bg-white object-contain" // the cover is the video's first frame, framed exactly like the video
            : "object-cover transition-[scale] duration-[900ms] ease-soft group-hover:scale-[1.04] motion-reduce:transition-none"
        }
      />
      {project.video && (
        <video
          ref={videoRef}
          src={project.video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={cx("absolute inset-0 size-full bg-white object-contain transition-opacity duration-[400ms]", active ? "opacity-100" : "opacity-0")}
        />
      )}
      {project.video && (
        <button
          type="button"
          className={cx(
            "watch-btn absolute right-2.5 bottom-2.5 z-[3] inline-flex size-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[rgba(17,17,20,0.84)] p-0 text-[14px] sm:right-auto sm:bottom-3.5 sm:left-3.5 sm:size-auto sm:min-h-11 sm:pr-[18px] sm:pl-3.5 font-medium text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] backdrop-blur-[8px] transition-[translate,background-color,opacity] duration-300 ease-soft hover:-translate-y-px hover:bg-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white",
            active && "pointer-events-none opacity-0"
          )}
          aria-label={`Watch demo: ${project.name}`}
          onClick={(e) => {
            e.stopPropagation();
            leave();
            onWatch();
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
          {/* phones show just the play icon; the aria-label names it */}
          <span className="hidden sm:inline">Watch demo</span>
        </button>
      )}
      {project.gallery && (
        <Image className={cx("media-alt object-cover transition-opacity duration-[400ms]", active ? "opacity-100" : "opacity-0")} src={project.gallery} alt="" aria-hidden="true" fill sizes="(max-width: 900px) 100vw, 800px" />
      )}
      <AnimatePresence>
        {active && (
          <motion.span
            className="media-cursor pointer-events-none absolute top-0 left-0 z-[2] -mt-[42px] -ml-[42px] hidden size-[84px] items-center justify-center rounded-full bg-night text-[13px] font-medium text-white [@media(hover:hover)]:flex"
            style={{ x, y }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            aria-hidden="true"
          >
            {project.video ? "Watch" : "Inside"}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

// Full demo player: a native modal dialog (focus stays inside, Escape closes it).
function VideoModal({ project, onClose }) {
  const ref = useRef(null);
  const openedAt = useRef(0);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    openedAt.current = performance.now();
    // Hold the page still behind the player.
    const lenis = window.__lenis;
    lenis?.stop();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevOverflow;
      lenis?.start();
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="video-modal m-auto max-h-[calc(100dvh-24px)] w-[min(1120px,calc(100vw-24px))] max-w-none cursor-auto overflow-hidden rounded-card border-0 bg-[#111114] p-0 text-white dark:ring-1 dark:ring-white/10 backdrop:bg-[rgba(10,10,14,0.75)] backdrop:backdrop-blur-[6px] open:animate-modal-in motion-reduce:open:animate-none"
      aria-label={`${project.name} demo`}
      data-lenis-prevent
      // The close event arrives a moment later. In development React mounts
      // twice, so by then the dialog may be open again: only react if it's shut.
      onClose={(e) => {
        if (!e.currentTarget.open) onClose();
      }}
      onClick={(e) => {
        // A tap on the dimmed backdrop closes the player. Clicks in the first
        // moment are ignored: the second half of a double-click on "Watch demo"
        // lands on the backdrop and would shut the player straight away.
        if (e.target !== e.currentTarget) return;
        if (e.detail > 1 || performance.now() - openedAt.current < 500) return;
        onClose();
      }}
    >
      <div className="flex items-center justify-between gap-3 py-2.5 pr-2.5 pl-5 text-[16px]">
        <strong>{project.name}</strong>
        <button type="button" className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22" aria-label="Close demo" onClick={onClose} autoFocus>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <video src={project.video} poster={project.image} controls autoPlay muted playsInline className="block aspect-video max-h-[calc(100dvh-100px)] w-full bg-black object-contain" />
    </dialog>
  );
}
