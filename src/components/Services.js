"use client";
import { motion } from "motion/react";
import { services } from "@/data/content";
import SectionHead from "./SectionHead";
import { ServiceIcon } from "./Icons";
import { card, cx, toneSoft } from "./ui";

const ease = [0.2, 0.8, 0.2, 1];

export default function Services() {
  return (
    <section id="services" className="pt-28">
      <SectionHead
        eyebrow="Services"
        title="What I can do"
        accent="for you."
        text="From the first wireframe to the deployed app: one person who speaks both design and code."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            className={cx(card, "flex flex-col gap-4 p-8 transition-shadow duration-[400ms] ease-soft hover:shadow-card")}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease, delay: i * 0.1 }}
            whileHover="hover"
          >
            <motion.span
              className={cx("flex size-[52px] items-center justify-center rounded-2xl", toneSoft[s.tone])}
              variants={{ hover: { rotate: -10, scale: 1.1 } }}
              transition={{ type: "spring", stiffness: 300, damping: 12 }}
            >
              <ServiceIcon name={s.icon} />
            </motion.span>
            <h3 className="mt-2 text-[26px] font-semibold tracking-[-0.04em]">{s.title}</h3>
            <p className="text-ink-2">{s.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
