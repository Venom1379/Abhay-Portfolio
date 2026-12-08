"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EXPERIENCE, type ExperienceItem } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import SectionHeader from "./SectionHeader";

interface ExperienceSectionProps {
  isActive: boolean;
}

const WORK_ITEMS = EXPERIENCE.filter((item) => item.type === "work");
const EDUCATION_ITEMS = EXPERIENCE.filter((item) => item.type === "education");

function TimelineColumn({
  title,
  icon,
  items,
  directionOffset,
}: {
  title: string;
  icon: React.ReactNode;
  items: ExperienceItem[];
  directionOffset: number;
}) {
  return (
    <div>
      <div className="reveal-item mb-4 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#ff0f55]/30 bg-[#ff0f55]/10 text-[#ff0f55]">
          {icon}
        </div>
        <h3 className="font-display text-xl font-bold tracking-wide text-white">
          {title}
        </h3>
      </div>

      <div className="relative pl-6">
        {/* Glowing crimson vertical line that draws top-to-bottom */}
        <div
          aria-hidden="true"
          className="timeline-line absolute bottom-2 left-[7px] top-2 w-[2px] origin-top bg-gradient-to-b from-[#ff0f55] via-[#ff0f55]/60 to-white/10 shadow-[0_0_12px_rgba(255,15,85,0.6)]"
        />

        <div className="space-y-4">
          {items.map((item, idx) => {
            const slideFrom = (idx + directionOffset) % 2 === 0 ? -24 : 24;
            return (
              <article
                key={item.id}
                data-slide={slideFrom}
                className="timeline-entry portfolio-card relative rounded-2xl border border-white/10 bg-[#111116]/90 p-4 sm:p-5"
              >
                {/* Pulsing dot node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 flex h-4 w-4 items-center justify-center"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff0f55]/50 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ff0f55] shadow-[0_0_10px_#ff0f55]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#ff0f55]/30 bg-[#ff0f55]/10 px-2.5 py-0.5 text-[11px] font-mono text-[#ff0f55]">
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#9b9ba8]">
                    <MapPin className="h-3 w-3 text-[#ff0f55]" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>

                <h4 className="font-display mt-2.5 text-lg font-bold text-white sm:text-xl">
                  {item.role}
                </h4>
                <p className="text-xs font-semibold text-[#d4d4de]">
                  {item.organization}
                </p>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9b9ba8]">
                  {item.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-[#181822] px-2 py-0.5 text-[10px] font-medium text-[#d4d4de]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection({
  isActive,
}: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const animateTimeline = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lines = el.querySelectorAll<HTMLElement>(".timeline-line");
    const entries = el.querySelectorAll<HTMLElement>(".timeline-entry");

    if (prefersReduced) {
      gsap.set(lines, { scaleY: 1 });
      gsap.set(entries, { x: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      lines,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 0.9,
        ease: "power3.out",
        overwrite: "auto",
      }
    );

    entries.forEach((entry, idx) => {
      const fromX = Number(entry.dataset.slide ?? -24);
      gsap.fromTo(
        entry,
        { x: fromX, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          delay: 0.12 + idx * 0.1,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    });
  }, []);

  useSectionReveal(sectionRef, isActive, animateTimeline);

  return (
    <div ref={sectionRef} className="mx-auto w-full max-w-6xl">
      <SectionHeader
        id="experience-heading"
        eyebrow="JOURNEY"
        title="Experience & Education"
        bgWord="EXPERIENCE"
      />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        <TimelineColumn
          title="Work Experience"
          icon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
          items={WORK_ITEMS}
          directionOffset={0}
        />

        <TimelineColumn
          title="Education"
          icon={<GraduationCap className="h-4 w-4" aria-hidden="true" />}
          items={EDUCATION_ITEMS}
          directionOffset={1}
        />
      </div>
    </div>
  );
}
