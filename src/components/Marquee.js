import { skills } from "@/data/content";

// Two rows of skill pills drifting in opposite directions (pauses on hover).
export default function Marquee() {
  const half = Math.ceil(skills.length / 2);
  const rows = [skills.slice(0, half), skills.slice(half)];

  return (
    <section
      className="group relative overflow-hidden pt-16 pb-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      aria-label="Tools I work with"
    >
      <p className="sr-only">
        {skills.join(", ")}
      </p>
      {rows.map((row, r) => {
        const loop = [...row, ...row, ...row, ...row];
        return (
          <div
            key={r}
            className={`marquee-track flex w-max animate-marquee gap-2.5 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${r === 1 ? "mt-2.5 [animation-direction:reverse]" : ""}`}
            aria-hidden="true"
          >
            {loop.map((s, i) => (
              <span key={i} className="rounded-full bg-white px-5 py-3 text-[15px] font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.06)]">{s}</span>
            ))}
          </div>
        );
      })}
    </section>
  );
}
