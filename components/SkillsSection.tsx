"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { Server, Layout, Database, Workflow } from "lucide-react";
import { CAPABILITY_PILLARS } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import SectionHeader from "./SectionHeader";

interface SkillsSectionProps {
  isActive: boolean;
}

const MARQUEE_TECHS = [
  "Laravel",
  "PHP",
  "CodeIgniter",
  "Node.js",
  "React.js",
  "MySQL",
  "MongoDB",
  "Shopify",
  "WordPress",
  "n8n",
  "REST APIs",
  "OAuth 2.0",
  "JavaScript",
  "Git",
];

function PillarIcon({ id }: { id: string }) {
  switch (id) {
    case "backend":
      return <Server className="h-5 w-5 text-[#ff0f55]" aria-hidden="true" />;
    case "frontend":
      return <Layout className="h-5 w-5 text-[#ff0f55]" aria-hidden="true" />;
    case "data-api":
      return <Database className="h-5 w-5 text-[#ff0f55]" aria-hidden="true" />;
    default:
      return <Workflow className="h-5 w-5 text-[#ff0f55]" aria-hidden="true" />;
  }
}

export default function SkillsSection({ isActive }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const popChips = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const chips = el.querySelectorAll<HTMLElement>(".skill-chip");
    if (chips.length === 0) return;

    if (prefersReduced) {
      gsap.set(chips, { scale: 1, opacity: 1 });
      return;
    }

    gsap.fromTo(
      chips,
      { scale: 0.85, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        stagger: 0.035,
        delay: 0.15,
        ease: "back.out(1.4)",
        overwrite: "auto",
      }
    );
  }, []);

  useSectionReveal(sectionRef, isActive, popChips);

  return (
    <div ref={sectionRef} className="mx-auto w-full max-w-6xl">
      <SectionHeader
        id="skills-heading"
        eyebrow="CAPABILITIES"
        title="Technical Skills"
        bgWord="SKILLS"
      />

      {/* 2x2 Capability Pillar Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {CAPABILITY_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="reveal-item portfolio-card rounded-2xl border border-white/10 bg-[#111116]/90 p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff0f55]/30 bg-[#ff0f55]/10">
                  <PillarIcon id={pillar.id} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#9b9ba8]">
                    {pillar.microTag}
                  </p>
                </div>
              </div>

              <span className="font-mono text-xs text-white/30">
                {pillar.index}
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#9b9ba8] sm:text-sm">
              {pillar.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {pillar.skills.map((skill) => (
                <span
                  key={skill.name}
                  title={skill.role}
                  className="skill-chip inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#181822] px-3 py-1 text-xs font-medium text-[#e4e4ee]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff0f55]" />
                  {skill.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Infinite Tech Marquee (pauses on hover) */}
      <div
        aria-label="Technologies marquee"
        className="reveal-item marquee-wrapper relative mt-6 overflow-hidden rounded-full border border-white/10 bg-[#101016]/80 py-2.5"
      >
        <div className="marquee-track flex w-max items-center gap-6 px-4">
          {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="flex items-center gap-2 whitespace-nowrap text-xs font-mono uppercase tracking-widest text-[#9b9ba8]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff0f55]/80" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
