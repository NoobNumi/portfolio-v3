"use client";
import { motion } from "motion/react";

// Fades and lifts its children into place when scrolled into view.
export default function Reveal({ children, delay = 0, y = 36, as = "div", className, style, amount = 0.25 }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}
