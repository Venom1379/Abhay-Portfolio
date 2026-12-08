"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { EXPERIENCE, PROFILE } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";

interface ExperienceSectionProps {
  isActive: boolean;
}

const MODES = ["all", "work", "education"] as const;
type FilterMode = (typeof MODES)[number];

function getOrgColor(id: string): string {
  switch (id) {
    case "codelink":
      return "text-[#5ea892]";
    case "softnoesis":
      return "text-[#c4644f]";
    default:
      return "text-[#9a7d3f]";
  }
}

export default function ExperienceSection({
  isActive,
}: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [modeIndex, setModeIndex] = useState(0);

  useSectionReveal(sectionRef, isActive);

  const mode: FilterMode = MODES[modeIndex];
  const visibleItems =
    mode === "all"
      ? EXPERIENCE
      : EXPERIENCE.filter((item) => item.type === mode);

  return (
    <div ref={sectionRef} className="mx-auto w-full max-w-6xl">
      {/* Header row with < > mode switchers */}
      <div className="reveal-item mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#9a7d3f]">
            {mode === "all"
              ? "WORK & EDUCATION"
              : mode === "work"
              ? "WORK EXPERIENCE"
              : "EDUCATION"}
          </p>
          <h2
            id="hayley-experience-heading"
            className="hayley-display mt-1 text-4xl font-extrabold uppercase tracking-tight text-[#b89b5e] sm:text-5xl"
          >
            EXPERIENCE
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setModeIndex((prev) => (prev - 1 + MODES.length) % MODES.length)
            }
            aria-label="Previous experience filter"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/15 text-[#111111] transition-colors hover:border-[#9a7d3f] hover:text-[#9a7d3f]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setModeIndex((prev) => (prev + 1) % MODES.length)}
            aria-label="Next experience filter"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/15 text-[#111111] transition-colors hover:border-[#9a7d3f] hover:text-[#9a7d3f]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Editorial Horizontal Rows */}
      <div className="divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="reveal-item grid items-start gap-3 py-4 sm:py-5 lg:grid-cols-12 lg:gap-6"
          >
            <div className="lg:col-span-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                {item.duration}
              </div>
              <div
                className={`hayley-display mt-0.5 text-sm font-extrabold uppercase tracking-wide ${getOrgColor(
                  item.id
                )}`}
              >
                {item.organization}
              </div>
            </div>

            <div className="lg:col-span-4">
              <h3 className="hayley-display text-sm font-extrabold uppercase tracking-wide text-[#111111] sm:text-base">
                {item.role}
              </h3>
              <p className="mt-0.5 text-[11px] font-medium text-[#6c6a63]">
                {item.location}
              </p>
            </div>

            <div className="lg:col-span-4">
              <p className="line-clamp-2 text-xs leading-relaxed text-[#6c6a63] sm:text-sm">
                {item.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA: DOWNLOAD MY CV */}
      <div className="reveal-item mt-7">
        <a
          href={PROFILE.resumePath}
          download="Abhay-Patel-Resume.pdf"
          className="hayley-pill-btn inline-flex items-center gap-2 rounded-full bg-[#5ea892] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm hover:bg-[#4d937e]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>DOWNLOAD MY CV</span>
        </a>
      </div>
    </div>
  );
}
