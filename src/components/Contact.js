"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { contact, hero, site, socials } from "@/data/content";
import SplitText from "./SplitText";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { bubble, bubbleTone, btn, btnLight, cx, display, float, linkArrow, linkArrowIcon } from "./ui";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative mt-28 overflow-hidden rounded-card bg-night px-6 pt-24 pb-8 text-center text-white sm:px-10 sm:pt-[110px] sm:pb-9"
    >
      <div className="relative mb-2 inline-block">
        <motion.div
          className="contact-photo-card relative aspect-[4/5] w-[clamp(120px,13vw,160px)] overflow-hidden rounded-card border-4 border-white shadow-[0_24px_40px_-20px_rgba(0,0,0,0.6)]"
          initial={{ y: 40, rotate: 0, opacity: 0 }}
          whileInView={{ y: 0, rotate: -6, opacity: 1 }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 160, damping: 16 }}
        >
          <Image src={hero.photo} alt="Photo of Nin" fill sizes="160px" className="object-cover object-[50%_45%]" />
        </motion.div>
        <motion.span
          className={cx(bubble, bubbleTone.b, float, "absolute -top-3.5 -right-[58px]")}
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 6 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.25 }}
        >
          {contact.bubble}
        </motion.span>
      </div>

      <h2 className={cx(display, "mx-auto mt-6 max-w-[900px]")}>
        <SplitText as="span" className="block" text={contact.title} inView stagger={0.08} />
        <SplitText as="span" className="block text-accent-soft" text={contact.accent} inView stagger={0.08} delay={0.15} />
      </h2>

      <Reveal delay={0.2}>
        <p className="mx-auto mt-6 max-w-[520px] text-[18px] text-subtle">{contact.text}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <Magnetic>
            <a className={cx(btn, btnLight)} href={site.calendly} target="_blank" rel="noreferrer">
              Book a meeting
            </a>
          </Magnetic>
          <a className={linkArrow} href={site.linkedin} target="_blank" rel="noreferrer">
            Message me on LinkedIn <span className={linkArrowIcon} aria-hidden="true">→</span>
          </a>
        </div>
      </Reveal>

      {/* Desktop: two equal side columns keep the social links truly centred,
          however wide the copyright and "Back to top" are. */}
      <footer className="mt-[88px] flex flex-wrap justify-between gap-5 border-t border-[#2e2e33] pt-6 text-left text-[14px] text-subtle md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <nav aria-label="Social" className="flex flex-wrap gap-6">
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="text-white hover:text-subtle">{s.name}</a>
          ))}
        </nav>
        <a href="#top" className="text-white hover:text-subtle md:justify-self-end">Back to top ↑</a>
      </footer>
    </section>
  );
}
