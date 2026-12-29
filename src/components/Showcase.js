"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { credentials, showcase } from "@/data/content";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Magnetic from "./Magnetic";
import { bubble, bubbleTone, btn, btnDark, btnSoft, cx, eyebrow, float, floatDelay, h2, panel, roundBtn, toneCard } from "./ui";


const stairBubble = "absolute z-20 text-[clamp(13px,1.5vw,20px)]";

// Left: eyebrow + headline with an accent line. Right: a stepped stack of
// degree and certificate cards; the up/down buttons cycle the front card.
export default function Showcase() {
  const items = [
    ...credentials.map((c) => ({ ...c, key: c.title, label: `${c.title}, ${c.issuer}` })),
  ];
  const [front, setFront] = useState(0);
  const n = items.length;
  const next = () => setFront((f) => (f + 1) % n);
  const prev = () => setFront((f) => (f - 1 + n) % n);

  // Step sizes come from the real stair and card sizes so the stack fits
  // every screen. Desktop keeps room on the right for the arrows; phones
  // keep room at the bottom.
  const stairRef = useRef(null);
  const [geo, setGeo] = useState(null);
  useLayoutEffect(() => {
    const el = stairRef.current;
    const card = el?.querySelector(".stair-card");
    if (!el || !card) return;
    const measure = () => {
      const W = el.offsetWidth, H = el.offsetHeight;
      const cw = card.offsetWidth, ch = card.offsetHeight;
      const phone = window.matchMedia("(max-width: 999px)").matches;
      const x0 = phone ? 0 : W * 0.06, y0 = H * 0.16;
      const right = phone ? 0 : 90, bottom = phone ? 70 : 0;
      setGeo({
        x0, y0,
        sx: Math.max(0, (W - cw - right - x0) / (n - 1)),
        sy: Math.max(0, (H - ch - bottom - y0) / (n - 1)),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [n]);

  return (
    <section
      id="education"
      className={cx(
        panel,
        "mt-28 grid grid-cols-1 gap-10 px-6 pt-14 pb-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:py-[72px] lg:pr-0 lg:pl-16"
      )}
    >
      <div>
        <Reveal y={12}><span className={eyebrow}>{showcase.eyebrow}</span></Reveal>
        <h2 className={cx(h2, "mt-4")}>
          {showcase.lines.map((line, i) => (
            <SplitText
              key={line}
              as="span"
              text={line}
              inView
              delay={i * 0.12}
              className={cx("block", i === showcase.accentLine && "text-accent-text")}
            />
          ))}
        </h2>
        <Reveal delay={0.2}><p className="mt-7 max-w-[320px] text-[15px] text-ink-2">{showcase.text}</p></Reveal>
        <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-2.5">
          <Magnetic>
            <a className={cx(btn, btnDark)} href="#projects">See projects</a>
          </Magnetic>
          <a className={cx(btn, btnSoft)} href={showcase.secondary.href} target="_blank" rel="noreferrer">
            {showcase.secondary.label}
          </a>
        </Reveal>
      </div>

      <div className="stair relative h-[440px] lg:h-[clamp(300px,42vw,520px)]" ref={stairRef} role="region" aria-roledescription="carousel" aria-label="Education and certificates">
        <motion.span
          className={cx(stairBubble, bubble, bubbleTone.red, float, "top-[2%] left-[6%]")}
          initial={{ scale: 0, rotate: -15 }}
          whileInView={{ scale: 1, rotate: -4 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.5 }}
        >
          {showcase.bubbleA}
        </motion.span>
        <motion.span
          // Phones: above the cards on the right, so the dark bubble never sits on the dark card
          className={cx(stairBubble, bubble, bubbleTone.dark, float, floatDelay, "top-[1%] right-[6%] lg:top-[14%] lg:right-auto lg:left-[52%]")}
          initial={{ scale: 0, rotate: 15 }}
          whileInView={{ scale: 1, rotate: 3 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.65 }}
        >
          {showcase.bubbleB}
        </motion.span>

        {items.map((item, i) => {
          // The front card sits on the last (top-most, fully visible) step.
          const pos = n - 1 - ((i - front + n) % n);
          return (
            <motion.div
              key={item.key}
              className={cx(
                // "stair-card" is a hook for the tests and the size measurement above
                "stair-card absolute flex aspect-[1/1.02] w-[min(70vw,290px)] cursor-pointer flex-col justify-between gap-2.5 overflow-hidden rounded-xl md:rounded-card p-[clamp(14px,1.8vw,26px)] shadow-[-18px_24px_44px_-24px_rgba(0,0,0,0.45)] lg:w-[clamp(140px,22vw,300px)]",
                toneCard[item.tone]
              )}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              animate={{
                left: geo ? geo.x0 + pos * geo.sx : `${6 + pos * 22}%`,
                top: geo ? geo.y0 + pos * geo.sy : `${16 + pos * 12}%`,
                y: 0,
                rotate: pos === 0 ? -2 : 0,
                zIndex: pos + 1,
              }}
              transition={{ type: "spring", stiffness: 140, damping: 20, delay: 0.1 + i * 0.06 }}
              onClick={() => setFront(i)}
            >
              <small className="text-[clamp(11px,0.85vw,12px)] font-medium tracking-[0.1em] uppercase">{item.kind} · {item.date}</small>
              <strong className="text-[clamp(15px,2vw,28px)] leading-[1.08] font-semibold tracking-[-0.03em]">{item.title}</strong>
              <span className="flex flex-col gap-1 text-[clamp(13px,1vw,14px)]">
                <span className="font-semibold">{item.issuer}</span>
                {item.href && (
                  <a className="underline underline-offset-3" href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.linkLabel || "Show credential"}: ${item.title}`} onClick={(e) => e.stopPropagation()}>
                    {item.linkLabel || "Show credential"} ↗
                  </a>
                )}
              </span>
            </motion.div>
          );
        })}

        <div className="absolute right-5 bottom-0 z-30 flex flex-row gap-2.5 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:flex-col">
          <button type="button" className={roundBtn} onClick={prev} aria-label="Previous card">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
          </button>
          <button type="button" className={roundBtn} onClick={next} aria-label="Next card">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
        <p className="sr-only" aria-live="polite">Showing {items[front].label}</p>
      </div>
    </section>
  );
}

