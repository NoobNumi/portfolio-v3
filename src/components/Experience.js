"use client";
import { motion } from "motion/react";
import { experiences } from "@/data/content";
import SectionHead from "./SectionHead";
import { card, cx, tag } from "./ui";

const ease = [0.2, 0.8, 0.2, 1];

// "Sep 2025 — Present": the ongoing end date is shown as a small green pill.
function When({ value }) {
  const [from, to] = value.split(" — ");
  if (to !== "Present") return value;
  return (
    <span className="whitespace-nowrap">
      {from} —{" "}
      <span className="present-pill inline-flex items-center gap-1.5 rounded-full bg-green-soft py-0.5 pr-2.5 pl-2 align-[1px] text-[13px] font-medium text-green-ink">
        <span className="size-1.5 rounded-full bg-[#22a06b]" aria-hidden="true" />
        Present
      </span>
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="pt-28">
      <SectionHead
        eyebrow="Experience"
        title="Where I've"
        accent="worked."
        text="Six roles across product teams, agencies and freelance, with design and engineering side by side."
      />
      <div className={cx(card, "p-2")}>
        {experiences.map((e, i) => (
          <motion.div
            key={e.role + e.company}
            className="flex flex-wrap gap-x-10 gap-y-3 rounded-inner border-b border-line px-4 py-7 sm:px-7 transition-colors duration-300 ease-soft last:border-b-0 hover:bg-[#f6f6f7]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease, delay: (i % 3) * 0.06 }}
          >
            <div className="flex-[0_0_170px] pt-1 text-[14px] text-muted tabular-nums"><When value={e.when} /></div>
            <div className="exp-role flex-[1_1_260px]">
              <strong className="block text-[22px] leading-[1.15] font-semibold tracking-[-0.035em]">{e.role}</strong>
              <span className="mt-1 block text-ink-2">{e.company}</span>
            </div>
            <p className="flex-[2_1_360px] text-[15px] text-ink-2">{e.text}</p>
            <div className="flex flex-[0_1_180px] flex-col items-start gap-2">
              <span className={cx(tag, "inline-block bg-chip text-ink")}>{e.type}</span>
              <small className="text-[13px] text-muted">{e.tools}</small>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
