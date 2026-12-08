"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { ABOUT_STATS, CAPABILITY_PILLARS } from "@/data/content";
import { useCountUp } from "@/hooks/useCountUp";
import { useSectionReveal } from "@/hooks/useSectionReveal";

interface AboutSectionProps {
  isActive: boolean;
  onContactClick: () => void;
}

export default function AboutSection({
  isActive,
  onContactClick,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { displayStats, runCounters } = useCountUp(ABOUT_STATS);
  const [expandedPillar, setExpandedPillar] = useState<string | null>(null);

  useSectionReveal(sectionRef, isActive, runCounters);

  return (
    <div ref={sectionRef} className="relative mx-auto w-full max-w-6xl">
      {/* Subtle decorative cream circle (bottom-left) & terracotta accent (right edge) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#e9e5dc]/70 lg:h-96 lg:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 hidden h-36 w-36 rounded-full bg-[#c4644f] lg:block"
      />

      <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Big Gold Number + Years Experience + Italic Note */}
        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            <div className="reveal-item hayley-display text-6xl font-extrabold leading-none text-[#b89b5e] sm:text-7xl lg:text-8xl">
              {displayStats[0]}
            </div>
            <p className="reveal-item hayley-display mt-3 text-base font-extrabold uppercase leading-tight tracking-wide text-[#111111] sm:text-lg">
              YEARS
              <br />
              EXPERIENCE
            </p>
          </div>

          <div className="reveal-item mt-8 lg:mt-16">
            <p className="text-xs italic leading-relaxed text-[#6c6a63] sm:text-sm">
              *{displayStats[1]} {ABOUT_STATS[1].label} &amp; {displayStats[2]}{" "}
              {ABOUT_STATS[2].label}.{" "}
              <button
                type="button"
                onClick={onContactClick}
                className="font-semibold text-[#9a7d3f] underline decoration-[#9a7d3f]/50 underline-offset-4 transition-colors hover:text-[#111111]"
              >
                Contact me
              </button>{" "}
              for full-stack work.
            </p>
          </div>
        </div>

        {/* Right Column: Editorial Statement + 2x2 Clean Services with Teal + Buttons */}
        <div className="lg:col-span-8">
          <h2
            id="hayley-about-heading"
            className="reveal-item text-xl font-bold leading-snug text-[#111111] sm:text-2xl lg:text-[26px]"
          >
            From beginning ideas to scalable production systems,{" "}
            <span className="text-[#9a7d3f]">
              built with PHP, Laravel, React &amp; MySQL.
            </span>
          </h2>

          <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {CAPABILITY_PILLARS.map((pillar) => {
              const isOpen = expandedPillar === pillar.id;
              return (
                <div key={pillar.id} className="reveal-item">
                  <h3 className="hayley-display text-sm font-extrabold uppercase tracking-wider text-[#111111] sm:text-base">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6c6a63] sm:text-sm">
                    {pillar.summary}
                  </p>

                  {isOpen && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {pillar.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className="rounded-full border border-[#111111]/10 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#111111]"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPillar(isOpen ? null : pillar.id)
                    }
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? "Hide" : "Show"} ${pillar.title} skills`}
                    className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#5ea892] text-white shadow-sm transition-transform duration-200 hover:scale-105 hover:bg-[#4d937e]"
                  >
                    <Plus
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
