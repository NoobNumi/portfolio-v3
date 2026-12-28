// Shared Tailwind class sets, so the same button, bubble or tag looks the
// same everywhere. Variants are full class strings (not built from pieces)
// so Tailwind can find them when it scans the code.

export const cx = (...classes) => classes.filter(Boolean).join(" ");

// Type
export const display = "font-semibold text-[clamp(36px,6.6vw,96px)] leading-[1.02] tracking-[-0.055em]";
export const h2 = "font-semibold text-[clamp(32px,4.4vw,64px)] leading-[1.05] tracking-[-0.05em]";
export const eyebrow = "inline-block text-xs font-semibold tracking-[0.22em] uppercase text-ink";

// Surfaces: every card and panel shares rounded-card
export const panel = "bg-panel rounded-card shadow-panel overflow-hidden";
export const card = "bg-card rounded-card";

// Buttons ("btn" / "link-arrow" / "icon-btn" are kept as hooks for the tests)
const btnBase =
  "btn inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-300 ease-soft";
export const btn = `${btnBase} min-h-12 px-[26px] text-[15px]`;
export const btnSm = `${btnBase} min-h-11 px-5 text-[14px]`;
export const btnDark = "bg-ink text-white hover:bg-[#2a2a30]";
export const btnLight = "bg-white text-ink";
export const btnSoft = "bg-page text-ink hover:bg-[#e2e2e5]";

export const linkArrow = "link-arrow group inline-flex items-center gap-1.5 min-h-11 font-medium text-[15px]";
export const linkArrowIcon =
  "transition-transform duration-[350ms] ease-soft group-hover:translate-x-1 motion-reduce:transition-none";

export const iconBtn = "icon-btn size-11 rounded-full items-center justify-center";
export const roundBtn =
  "size-11 rounded-full bg-white text-ink shadow-[0_2px_8px_rgba(0,0,0,0.1)] inline-flex items-center justify-center cursor-pointer transition-[scale,background-color,color] duration-300 ease-soft hover:scale-[1.08] hover:bg-ink hover:text-white";

// Speech bubbles: add `relative` or `absolute` where you use one.
export const bubble =
  "bubble inline-block px-[18px] py-2 rounded-[18px] text-white font-medium tracking-[-0.02em] after:absolute after:-bottom-1.5 after:left-1/2 after:size-3 after:-translate-x-1/2 after:rotate-45 after:rounded-[2px] after:bg-inherit";
export const bubbleTone = {
  a: "bg-bubble-a",
  b: "bg-bubble-b",
  red: "bg-accent",
  dark: "bg-ink",
};
// "float" is kept as a hook for the tests
export const float = "float animate-float motion-reduce:animate-none";
export const floatDelay = "[animation-delay:-2.2s]";

// Tags and pills
export const tag = "px-3 py-[5px] rounded-xl text-[13px] font-medium";
export const toneSoft = {
  blue: "bg-blue-soft text-blue-ink",
  green: "bg-green-soft text-green-ink",
  yellow: "bg-yellow-soft text-yellow-ink",
};
export const pill = "px-3 py-1.5 rounded-full bg-chip text-[13px] text-ink-2";

// Solid card colours (hero fan, education cards)
export const toneCard = {
  yellow: "bg-sun text-ink",
  blue: "bg-bubble-a text-white",
  dark: "bg-ink text-white",
  green: "bg-bubble-b text-white",
  red: "bg-accent text-white",
  light: "bg-white text-ink",
};
