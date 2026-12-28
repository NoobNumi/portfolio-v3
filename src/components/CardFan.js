"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { hero } from "@/data/content";
import { bubble, bubbleTone, cx, float, floatDelay, toneCard } from "./ui";


// Five text cards that deal out from a stack into a fan, follow the cursor
// with a little depth, and lift when hovered. Content: hero.cards.
const cards = hero.cards.map((card, i) => ({ ...card, k: i - 2 }));

const fanBubble = "absolute z-20 text-[clamp(13px,1.6vw,22px)]";

export default function CardFan() {
  const stageRef = useRef(null);
  const [cardW, setCardW] = useState(200);
  const [fit, setFit] = useState(0.84); // how far apart the cards sit
  const [compact, setCompact] = useState(false); // phones: middle three cards only
  const [hovered, setHovered] = useState(null);
  const reduce = useReducedMotion();

  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  useEffect(() => {
    const el = stageRef.current;
    const measure = () => {
      const card = el.querySelector(".fan-card:not(.center)");
      if (!card) return;
      const w = card.offsetWidth;
      setCardW(w);
      // phones show the middle three cards; keep them inside the stage
      const small = el.offsetWidth < 600;
      setCompact(small);
      setFit(Math.min(0.84, (el.offsetWidth - w - 16) / ((small ? 2 : 4) * w)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onMove = (e) => {
    if (reduce) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(null);
  };

  return (
    <div className="relative mt-14 h-[clamp(190px,30vw,400px)] w-full max-w-[1100px]" ref={stageRef} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.span
        className={fanBubble}
        style={{ left: "7%", top: "-4%" }}
        initial={{ scale: 0, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: -5, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.9 }}
      >
        <span className={cx(bubble, bubbleTone.a, float, "relative")}>{hero.bubbleLeft}</span>
      </motion.span>
      <motion.span
        className={fanBubble}
        style={{ right: "7%", top: "2%" }}
        initial={{ scale: 0, rotate: 20, opacity: 0 }}
        animate={{ scale: 1, rotate: 5, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1.0 }}
      >
        <span className={cx(bubble, bubbleTone.b, float, floatDelay, "relative")}>{hero.bubbleRight}</span>
      </motion.span>

      <div className="absolute inset-0 flex items-center justify-center">
        {cards.filter((card) => !compact || Math.abs(card.k) < 2).map((card) => (
          <FanCard
            key={card.label}
            card={card}
            cardW={cardW}
            fit={fit}
            mx={mx}
            my={my}
            hovered={hovered}
            setHovered={setHovered}
          />
        ))}
      </div>
    </div>
  );
}

function FanCard({ card, cardW, fit, mx, my, hovered, setHovered }) {
  const { k } = card;
  const depth = 18 + Math.abs(k) * 10; // outer cards drift more
  const px = useTransform(mx, (v) => v * depth * (k === 0 ? 0.6 : 1));
  const py = useTransform(my, (v) => v * depth * 0.6);

  const isHover = hovered === k;
  const someoneHovered = hovered !== null;
  const spread = someoneHovered ? fit * 1.1 : fit;

  const target = {
    x: k * cardW * spread,
    y: (isHover ? -24 : 0) + [44, 12, 0, 12, 44][k + 2],
    rotate: isHover ? k * 2 : k * 7,
    scale: isHover ? 1.06 : 1,
    opacity: 1,
  };

  return (
    <motion.div
      style={{ x: px, y: py, position: "absolute", zIndex: isHover ? 10 : { "-2": 1, "-1": 2, "0": 6, "1": 2, "2": 1 }[k] }}
    >
      <motion.div
        className={cx(
          // "fan-card", "fan-text" and "center" are hooks for the tests and the size measurement above
          "fan-card fan-text flex aspect-[4/5] cursor-pointer flex-col justify-between overflow-hidden rounded-xl md:rounded-card p-[clamp(10px,1.6vw,20px)] shadow-[0_24px_44px_-20px_rgba(0,0,0,0.4)]",
          toneCard[card.tone],
          k === 0 ? "center w-[clamp(112px,19vw,250px)]" : "w-[clamp(96px,16vw,210px)]",
          k > 0 ? "items-end text-right" : "text-left"
        )}
        style={{ position: "relative" }}
        initial={{ x: 0, y: 140, rotate: 0, scale: 0.85, opacity: 0 }}
        animate={target}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 18,
          delay: hovered === null ? 0.35 + Math.abs(k) * 0.08 : 0,
        }}
        onMouseEnter={() => setHovered(k)}
        onMouseLeave={() => setHovered(null)}
      >
        <small className="text-[clamp(11px,0.9vw,12px)] font-medium tracking-[0.1em] uppercase">{card.label}</small>
        <strong className={cx("leading-[1.1] font-semibold tracking-[-0.03em]", k === 0 ? "text-[clamp(12px,1.6vw,22px)]" : "text-[clamp(13px,1.8vw,25px)]")}>
          {card.items.map((item) => (
            <span key={item} className={cx("block", item.startsWith("@") && "mb-[0.35em] font-normal opacity-85")}>{item}</span>
          ))}
        </strong>
      </motion.div>
    </motion.div>
  );
}

