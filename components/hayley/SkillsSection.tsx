"use client";

import { useRef } from "react";
import { Server, Layout, Database, Workflow } from "lucide-react";
import { CAPABILITY_PILLARS } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";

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
];

function PillarIcon({ id }: { id: string }) {
  switch (id) {
    case "backend":
      return <Server className="h-4 w-4 text-[#9a7d3f]" aria-hidden="true" />;
    case "frontend":
      return <Layout className="h-4 w-4 text-[#9a7d3f]" aria-hidden="true" />;
    case "data-api":
      return <Database className="h-4 w-4 text-[#9a7d3f]" aria-hidden="true" />;
    default:
      return <Workflow className="h-4 w-4 text-[#9a7d3f]" aria-hidden="true" />;
  }
}

export default function SkillsSection({ isActive }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  useSectionReveal(sectionRef, isActive);

  return (
    <div ref={sectionRef} className="mx-auto w-full max-w-6xl">
      <div className="mb-6">
        <p className="reveal-item text-xs font-bold uppercase tracking-[0.26em] text-[#9a7d3f]">
          CAPABILITIES
        </p>
        <h2
          id="hayley-skills-heading"
          className="reveal-item hayley-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-[#b89b5e] sm:text-5xl"
        >
          Technical Skills
        </h2>
      </div>

      {/* 2x2 Pillar Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {CAPABILITY_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="reveal-item hayley-card rounded-2xl border border-[#111111]/10 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b89b5e]/15">
                  <PillarIcon id={pillar.id} />
                </div>
                <div>
                  <h3 className="hayley-display text-lg font-extrabold uppercase text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a7d3f]">
                    {pillar.microTag}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#111111]/35">
                {pillar.index}
              </span>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#5a5852] sm:text-sm">
              {pillar.summary}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {pillar.skills.map((skill) => (
                <span
                  key={skill.name}
                  title={skill.role}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/10 bg-[#f6f4ef] px-3 py-1 text-xs font-medium text-[#111111]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5ea892]" />
                  {skill.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Outlined Tech Marquee (pauses on hover) */}
      <div
        aria-label="Technologies marquee"
        className="reveal-item hayley-marquee-wrapper mt-6 overflow-hidden border-y border-[#111111]/10 py-3"
      >
        <div className="hayley-marquee-track flex w-max items-center gap-8 px-4">
          {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="hayley-display hayley-text-outline whitespace-nowrap text-2xl font-extrabold uppercase tracking-wider sm:text-3xl"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
