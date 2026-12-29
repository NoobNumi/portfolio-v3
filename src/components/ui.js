// Shared Tailwind class sets, so the same button, bubble or tag looks the
// same everywhere. Variants are full class strings (not built from pieces)
// so Tailwind can find them when it scans the code.

export const cx = (...classes) => classes.filter(Boolean).join(" ");

// Type
export const display = "font-semibold text-[clamp(36px,6.6vw,96px)] leading-[1.02] tracking-[-0.055em]";
export const h2 = "font-semibold text-[clamp(32px,4.4vw,64px)] leading-[1.05] tracking-[-0.05em]";
export const eyebrow = "inline-block text-xs font-semibold tracking-[0.22em] uppercase text-ink";

// Surfaces: every card and panel shares rounded-card
// Tailwind writes shadow values into the class itself, so dark mode needs its
// own shadow here: the light one has a white top highlight.
export const panel =
  "bg-panel rounded-card shadow-panel overflow-hidden dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_30px_60px_-30px_rgba(0,0,0,0.7)]";
export const card = "bg-card rounded-card";

// Buttons ("btn" / "link-arrow" / "icon-btn" are kept as hooks for the tests)
const btnBase =
  "btn inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-300 ease-soft";
export const btn = `${btnBase} min-h-12 px-[26px] text-[15px]`;
export const btnSm = `${btnBase} min-h-11 px-5 text-[14px]`;
export const btnDark = "bg-ink text-on-ink hover:bg-ink-hover"; // inverts in dark mode
export const btnLight = "bg-white text-night"; // on the contact panel, which stays dark
export const btnSoft = "bg-page text-ink hover:bg-soft-hover";

export const linkArrow = "link-arrow group inline-flex items-center gap-1.5 min-h-11 font-medium text-[15px]";
export const linkArrowIcon =
  "transition-transform duration-[350ms] ease-soft group-hover:translate-x-1 motion-reduce:transition-none";

export const iconBtn = "icon-btn size-11 rounded-full items-center justify-center";
export const roundBtn =
  "size-11 rounded-full bg-card text-ink shadow-[0_2px_8px_rgba(0,0,0,0.1)] inline-flex items-center justify-center cursor-pointer transition-[scale,background-color,color] duration-300 ease-soft hover:scale-[1.08] hover:bg-ink hover:text-on-ink";

// Speech bubbles: add `relative` or `absolute` where you use one.
export const bubble =
  "bubble inline-block px-[18px] py-2 rounded-[18px] font-medium tracking-[-0.02em] after:absolute after:-bottom-1.5 after:left-1/2 after:size-3 after:-translate-x-1/2 after:rotate-45 after:rounded-[2px] after:bg-inherit";
export const bubbleTone = {
  a: "bg-bubble-a text-white",
  b: "bg-bubble-b text-white",
  red: "bg-accent text-white",
  dark: "bg-ink text-on-ink", // flips to a light bubble in dark mode, so it stays visible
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
  yellow: "bg-sun text-night",
  blue: "bg-bubble-a text-white",
  dark: "bg-night text-white dark:ring-1 dark:ring-white/10",
  green: "bg-bubble-b text-white",
  red: "bg-accent text-white",
  light: "bg-card text-ink",
};
