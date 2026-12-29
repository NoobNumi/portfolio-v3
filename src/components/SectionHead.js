"use client";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { cx, eyebrow as eyebrowClass, h2 } from "./ui";

// Left-aligned section heading: letter-spaced eyebrow, a headline whose
// last part is set in the accent colour, and an optional side note.
export default function SectionHead({ eyebrow, title, accent, text }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 px-2">
      <div>
        <Reveal y={12}><span className={eyebrowClass}>{eyebrow}</span></Reveal>
        <h2 className={cx(h2, "mt-3.5")}>
          <SplitText as="span" text={title} inView className="block" />
          {accent && <SplitText as="span" text={accent} inView delay={0.12} className="block text-accent-text" />}
        </h2>
      </div>
      {text && (
        <Reveal delay={0.15}><p className="max-w-[340px] text-[15px] text-ink-2">{text}</p></Reveal>
      )}
    </div>
  );
}
