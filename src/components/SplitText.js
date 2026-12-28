"use client";
import { motion } from "motion/react";

// Reveals text word by word, each word sliding up from behind a mask.
// inView = animate when scrolled into view, otherwise animate on load.
export default function SplitText({ text, as = "h2", className, delay = 0, inView = false, stagger = 0.06 }) {
  const Tag = motion[as];
  const words = text.split(" ");

  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } },
  };

  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.5 } }
    : { animate: "show" };

  return (
    <Tag className={className} initial="hidden" variants={parent} {...trigger}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        // Each word is masked so it can slide up into view. The padding (with a
        // matching negative margin) gives tightly spaced letters and descenders
        // room, so their edges are never clipped by the mask.
        <span key={i} className="-mx-[0.1em] -mb-[0.08em] inline-block overflow-hidden px-[0.1em] pb-[0.08em] align-top" aria-hidden="true">
          <motion.span className="inline-block will-change-transform" variants={child}>{word}</motion.span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </Tag>
  );
}
