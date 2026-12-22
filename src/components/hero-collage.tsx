import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Disc3,
  Headphones,
  Star,
  X,
} from "lucide-react";

import { heroCollage as c } from "@/data/hero-collage";
import { cn } from "@/lib/utils";

const PHOTO = "/images/profile.jpg";

// Internal paths use Next's Link; everything else opens in a new tab.
function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

// Shared look for the floating glass widgets
const glass =
  "border border-white/25 bg-[#101010]/75 backdrop-blur-md shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]";
const pill = cn(
  glass,
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#F5F2F0] transition-colors hover:border-[#93032E] hover:text-white",
);
const caption =
  "font-mono text-[10px] uppercase leading-relaxed tracking-wider text-[#A6A0A2]";

export function HeroCollage({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto aspect-[10/11] w-full max-w-[520px] select-none lg:max-w-[min(500px,calc((100svh-3rem-8vh)*0.9))]",
        className,
      )}
    >
      {/* ── Back layer: rings and outlined type ───────────────────── */}

      <div
        aria-hidden="true"
        className="absolute left-[-8%] top-[30%] aspect-square w-[50%] rounded-full border border-white/15 bg-[#1b1b1b]"
      >
        <div className="absolute inset-[14%] rounded-full border border-white/10" />
        <div className="absolute inset-[30%] rounded-full border border-dashed border-white/10" />
      </div>

      <div
        aria-hidden="true"
        className="absolute right-[-10%] top-[50%] aspect-square w-[42%] rounded-full border border-white/15 bg-[#1b1b1b]"
      >
        <div className="absolute inset-[18%] rounded-full border border-white/10" />
        <div className="absolute inset-[38%] rounded-full border border-[#93032E]/40" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[5%] sm:right-[-8%] z-[15] font-mono text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(245,242,240,0.45)]"
      >
        {c.outlineWords.map((word, i) => (
          <div key={i} className={i % 2 ? "opacity-50" : undefined}>
            {word}
          </div>
        ))}
      </div>

      {/* ── Photo ────────────────────────────────────────────────── */}

      <div className="absolute inset-x-[8%] bottom-[7%] top-[3%] z-10 sm:inset-x-[17%] overflow-hidden rounded-t-[2rem] [mask-image:linear-gradient(to_bottom,black_72%,transparent)]">
        <Image
          src={PHOTO}
          alt="Pragya Rai"
          fill
          priority
          unoptimized
          sizes="(min-width: 1024px) 340px, 60vw"
          className="object-cover object-top"
        />
        {/* faint scanlines for a screen feel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(to_bottom,white_0px,white_1px,transparent_1px,transparent_3px)]"
        />
      </div>

      {/* ── Front layer: widgets ─────────────────────────────────── */}

      {/* Top-left caption */}
      <p className={cn(caption, "absolute left-0 top-0 z-20")}>
        {c.topLeftCaption.line1}
        <br />
        <span className="text-[#F5F2F0]">{c.topLeftCaption.line2}</span>
      </p>

      {/* Top-right link */}
      <SmartLink
        href={c.topRightLink.href}
        className={cn(
          caption,
          "absolute right-0 top-0 z-20 inline-flex items-center gap-1 text-[#F5F2F0] hover:text-[#93032E]",
        )}
      >
        {c.topRightLink.label}
        <ArrowRight className="size-3" />
      </SmartLink>

      {/* Star pill */}
      <SmartLink
        href={c.starPill.href}
        className={cn(pill, "absolute left-[0%] top-[13%] z-20")}
      >
        <Star className="size-3.5 fill-current" />
        {c.starPill.label}
      </SmartLink>

      {/* Terminal window */}
      <div
        className={cn(
          glass,
          "absolute right-[-11%] top-[21%] z-20 hidden w-[39%] overflow-hidden sm:block rounded-xl font-mono text-[10px] leading-relaxed",
        )}
      >
        <div className="flex items-center gap-1.5 border-b border-white/15 px-3 py-2">
          <span className="size-2 rounded-full bg-[#93032E]" />
          <span className="size-2 rounded-full bg-white/40" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-2 truncate text-[#A6A0A2]">{c.terminal.title}</span>
        </div>
        <div className="space-y-1.5 px-3 py-2.5">
          {c.terminal.lines.map((line) => (
            <div key={line.command}>
              <div className="text-[#F5F2F0]">
                <span className="text-[#93032E]">$</span> {line.command}
              </div>
              <div className="text-[#A6A0A2]">{line.output}</div>
            </div>
          ))}
          <div className="text-[#F5F2F0]">
            <span className="text-[#93032E]">$</span> {c.terminal.prompt}
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-[#F5F2F0] motion-safe:animate-[caret-blink_1.1s_steps(1)_infinite]"
            />
          </div>
        </div>
      </div>

      {/* Now playing */}
      <SmartLink
        href={c.nowPlaying.href}
        className="group absolute left-[-4%] top-[40%] z-20 hidden items-center sm:flex"
      >
        <span
          className={cn(
            glass,
            "relative grid size-14 shrink-0 place-items-center rounded-full bg-[#F5F2F0] text-[#151515]",
          )}
        >
          <Headphones className="size-6" />
        </span>
        <span
          className={cn(
            glass,
            "-ml-3 flex items-center gap-2.5 rounded-full py-2 pl-5 pr-3 transition-colors group-hover:border-[#93032E]",
          )}
        >
          <span className="text-[10px] leading-tight text-[#A6A0A2]">
            {c.nowPlaying.label}
            <br />
            <span className="text-[11px] font-semibold uppercase text-[#F5F2F0]">
              {c.nowPlaying.song}
            </span>
            <br />
            by <span className="font-semibold text-[#F5F2F0]">{c.nowPlaying.artist}</span>
          </span>
          <Disc3 className="size-5 text-[#F5F2F0] motion-safe:animate-[spin_4s_linear_infinite]" />
        </span>
      </SmartLink>

      {/* Code-icon button */}
      <span
        aria-hidden="true"
        className={cn(
          glass,
          "absolute left-[-6%] top-[60%] z-20 hidden size-10 sm:grid place-items-center rounded-full text-[#F5F2F0]",
        )}
      >
        <CodeXml className="size-4" />
      </span>

      {/* See more pill */}
      <SmartLink
        href={c.morePill.href}
        className={cn(pill, "absolute right-[-4%] top-[61%] z-20 hidden sm:inline-flex")}
      >
        {c.morePill.label}
        <ArrowUpRight className="size-3.5" />
      </SmartLink>

      {/* Profile card */}
      <div
        className={cn(
          glass,
          "absolute bottom-[11%] left-0 z-20 flex w-[78%] items-center sm:left-[-3%] sm:w-[56%] gap-3 rounded-2xl p-3 pr-4",
        )}
      >
        <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-1 ring-white/40">
          <Image src={PHOTO} alt="" fill unoptimized sizes="44px" className="object-cover object-top" />
        </div>
        <div className="min-w-0 text-[10px] leading-snug text-[#A6A0A2]">
          <div>
            from <span className="font-semibold text-[#F5F2F0]">{c.profileCard.source}</span>
          </div>
          <div className="truncate text-sm font-bold uppercase tracking-wide text-[#F5F2F0]">
            {c.profileCard.name}
          </div>
          <div className="font-mono text-[#F5F2F0]">{c.profileCard.handle}</div>
          <div className="mt-0.5 truncate uppercase tracking-wider">
            {c.profileCard.meta.join("  |  ")}
          </div>
        </div>
        <SmartLink
          href={c.profileCard.href}
          className="absolute -top-3 right-4 rounded-full border border-white/30 bg-[#F5F2F0] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#151515] transition-colors hover:bg-[#93032E] hover:text-white"
        >
          {c.profileCard.buttonLabel}
        </SmartLink>
      </div>

      {/* Hashtag chip */}
      <SmartLink
        href={c.hashtag.href}
        className={cn(
          glass,
          "absolute bottom-[15%] right-[-2%] z-20 hidden items-center gap-5 sm:inline-flex rounded-full px-5 py-3 font-mono text-xs text-[#F5F2F0] transition-colors hover:border-[#93032E]",
        )}
      >
        {c.hashtag.label}
        <X className="size-3 text-[#A6A0A2]" />
      </SmartLink>

      {/* Bottom caption */}
      <p className={cn(caption, "absolute bottom-0 left-0 z-20")}>{c.bottomLeftCaption}</p>
    </div>
  );
}
