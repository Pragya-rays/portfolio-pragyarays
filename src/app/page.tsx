import { HeroCollage } from "@/components/hero-collage";
import { siteConfig } from "@/data/site";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-[#151515] text-[#F5F2F0]">

      <section id="about" className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 lg:min-h-[calc(100svh-3rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-16 lg:py-[3vh]">

        {/* Left: Introduction */}
        <div className="max-w-2xl">

          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-[#A6A0A2] lg:mb-[2vh]">
           00 / Hi , I&apos;M PRAGYA
          </p>

          <h1 className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[clamp(2.75rem,6.5vh,4.75rem)]">
            Engineer.
            <br />
            Creator.
            <br />
            <span className="text-[#A6A0A2]">Shipper.</span>
          </h1>

          <h2 className="mt-6 text-lg font-medium text-balance sm:text-xl lg:mt-[2.5vh]">
            Computer Science Student & Full-Stack Developer.
          </h2>

          <div className="mt-4 space-y-3 text-justify text-base leading-7 text-wrap text-[#A6A0A2] sm:text-pretty hyphens-auto sm:text-left sm:hyphens-none lg:mt-[1.8vh] lg:text-[15px] lg:leading-[1.7]">
            <p>
              I&apos;ve always been drawn to technology, from exploring new tools to understanding how things work and building for the web. Over time, that curiosity has grown into a genuine interest in software development and everything happening around tech.
            </p>
            <p>
              I believe the fastest way to learn is to build. Experiment, break things, solve problems, and try again. One small win can change the entire trajectory of your life, and sometimes, that win is a project you build and ship.
            </p>
            <p>
              Beyond coding, I&apos;m interested in media, what&apos;s happening around the world, and connecting with people who have interesting ideas and perspectives. I love exploring different things, but I always find my way back to what I enjoy most: building with technology.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-3 lg:mt-[2.5vh]">
            <h3 className="text-lg font-medium text-balance sm:text-xl">
              Open to Work: Full-Time, Freelance, or Collabs.
            </h3>

            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm font-medium text-[#F5F2F0] underline decoration-[#93032E] underline-offset-8 transition-colors hover:text-[#93032E] lg:text-base"
            >
              Let&apos;s talk ↗
            </a>
          </div>

        </div>

        {/* Right: Photo collage (shown above the text on phone and tablet) */}
        <HeroCollage className="order-first lg:order-none" />

      </section>
    </div>
  );
}
