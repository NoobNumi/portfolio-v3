"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { hero, site } from "@/data/content";
import SplitText from "./SplitText";
import CardFan from "./CardFan";
import Magnetic from "./Magnetic";
import { btn, btnDark, cx, display, linkArrow, linkArrowIcon, panel } from "./ui";

const ease = [0.2, 0.8, 0.2, 1];

export default function Hero() {
  return (
    <section id="top" className={cx("hero relative", panel)}>
      <div className="flex flex-col items-center px-5 pt-[130px] pb-[72px] text-center">
        {site.showAvailability && (
          <motion.span
            className="status inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-[14px] font-medium shadow-soft"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
          >
            <span className="relative size-2 rounded-full bg-[#22a06b] after:absolute after:inset-0 after:animate-ping-soft after:rounded-full after:bg-[#22a06b] motion-reduce:after:animate-none" />
            {site.availability}
          </motion.span>
        )}

        <h1 className={cx(display, "mt-7 max-w-[980px]")}>
          {hero.title.map((line, i) => (
            <span key={line} className="block">
              <SplitText
                as="span"
                className={i === hero.accentLine ? "text-accent-text" : undefined}
                text={line}
                delay={0.15 + i * 0.15}
              />
            </span>
          ))}
        </h1>

        <CardFan />

        {/* Slides in without starting invisible, so browsers count it as
            painted straight away (keeps Largest Contentful Paint fast). */}
        <motion.p
          className="hero-intro mt-7 max-w-[600px] text-[18px] text-ink-2"
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
        >
          {hero.intro}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.8 }}
        >
          <Magnetic>
            <a className={cx(btn, btnDark)} href={site.calendly} target="_blank" rel="noreferrer">
              Book a meeting
            </a>
          </Magnetic>
          <a className={linkArrow} href={site.linkedin} target="_blank" rel="noreferrer">
            Message me on LinkedIn <span className={linkArrowIcon} aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
