"use client";

import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Code2, Download, MapPin } from "lucide-react";
import { ABOUT_STATS, PROFILE } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import SectionHeader from "./SectionHeader";

interface AboutSectionProps {
  isActive: boolean;
  onContactClick: () => void;
}

function parseStatValue(value: string): {
  target: number;
  decimals: number;
  suffix: string;
} {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, decimals: 0, suffix: value };
  const numStr = match[1];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return {
    target: parseFloat(numStr),
    decimals,
    suffix: match[2] ?? "",
  };
}

export default function AboutSection({
  isActive,
  onContactClick,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [displayStats, setDisplayStats] = useState<string[]>(() =>
    ABOUT_STATS.map((s) => s.value)
  );

  const runCounters = useCallback(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setDisplayStats(ABOUT_STATS.map((s) => s.value));
      return;
    }

    ABOUT_STATS.forEach((stat, idx) => {
      const { target, decimals, suffix } = parseStatValue(stat.value);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.15,
        delay: 0.15 + idx * 0.1,
        ease: "power2.out",
        onUpdate: () => {
          const formatted =
            decimals > 0 ? obj.val.toFixed(decimals) : Math.round(obj.val).toString();
          setDisplayStats((prev) => {
            const next = [...prev];
            next[idx] = `${formatted}${suffix}`;
            return next;
          });
        },
      });
    });
  }, []);

  useSectionReveal(sectionRef, isActive, runCounters);

  return (
    <div ref={sectionRef} className="mx-auto w-full max-w-6xl">
      <SectionHeader
        id="about-heading"
        eyebrow="ABOUT ME"
        title="Who I am"
        bgWord="ABOUT"
      />

      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Bio, Stat Counters, Actions */}
        <div className="lg:col-span-7">
          <p className="reveal-item text-base leading-relaxed text-[#d4d4de] sm:text-lg">
            {PROFILE.introduction}
          </p>

          <div className="reveal-item mt-4 flex flex-wrap items-center gap-4 text-sm text-[#9b9ba8]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#121218] px-3.5 py-1 text-xs font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to full-time, remote &amp; hybrid Web Developer / Backend Engineer roles
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#9b9ba8]">
              <MapPin className="h-3.5 w-3.5 text-[#ff0f55]" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          {/* 3 Stat Counters */}
          <div className="reveal-item mt-7 grid grid-cols-3 gap-3 sm:gap-4">
            {ABOUT_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className="portfolio-card rounded-xl border border-white/10 bg-[#111116]/90 p-4 sm:p-5"
              >
                <div className="font-display text-2xl font-bold text-[#ff0f55] sm:text-4xl">
                  {displayStats[idx]}
                </div>
                <div className="mt-1 text-xs font-medium text-[#9b9ba8] sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="reveal-item mt-7 flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.resumePath}
              download="Abhay-Patel-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full bg-[#ff0f55] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,15,85,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#e60b4c]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onContactClick}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#14141b] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff0f55] hover:bg-[#ff0f55]/10"
            >
              <span>Contact Me</span>
              <ArrowRight
                className="h-4 w-4 text-[#ff0f55] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right: Tech-themed concentric rotating rings + AP monogram */}
        <div className="reveal-item flex items-center justify-center lg:col-span-5">
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
            {/* Ambient crimson glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-8 rounded-full bg-[#ff0f55]/20 blur-[56px]"
            />

            {/* Outer rotating ring with orbiting dot */}
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-white/15"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#ff0f55] shadow-[0_0_12px_#ff0f55]" />
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white/70" />
            </div>

            {/* Middle reverse-rotating ring with orbiting dots */}
            <div
              aria-hidden="true"
              className="animate-spin-reverse-slow absolute inset-7 rounded-full border border-[#ff0f55]/30"
            >
              <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#ff0f55]" />
              <span className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full bg-white/60" />
            </div>

            {/* Inner static ring */}
            <div
              aria-hidden="true"
              className="absolute inset-14 rounded-full border border-white/10 bg-[#0d0d13]/80"
            />

            {/* Center Tech Core (no AP logo) */}
            <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#ff0f55]/45 bg-[#111116]/95 p-4 text-center shadow-[0_0_30px_rgba(255,15,85,0.28)]">
              <Code2 className="h-7 w-7 text-[#ff0f55]" aria-hidden="true" />
              <span className="font-display mt-2 text-sm font-bold tracking-wide text-white">
                {PROFILE.name}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9b9ba8]">
                {PROFILE.concept}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
