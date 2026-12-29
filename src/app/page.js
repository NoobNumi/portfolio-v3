import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Showcase from "@/components/Showcase";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-on-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main" tabIndex={-1} className="p-4 outline-none sm:p-6">
        <div className="mx-auto max-w-[1360px]">
          <Hero />
          <Marquee />
          <Showcase />
          <Projects />
          <Services />
          <Experience />
          <Contact />
        </div>
      </main>
    </SmoothScroll>
  );
}
