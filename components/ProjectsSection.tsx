"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Layers } from "lucide-react";
import { PROJECTS } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";

interface ProjectsSectionProps {
  isActive: boolean;
  onPauseLenis?: (paused: boolean) => void;
}

const FEATURED_FIVE = PROJECTS.filter((p) => p.featured).slice(0, 5);

export default function ProjectsSection({ isActive }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useSectionReveal(sectionRef, isActive);

  return (
    <div ref={sectionRef} className="mx-auto w-full max-w-6xl">
      <SectionHeader
        id="projects-heading"
        eyebrow="PORTFOLIO"
        title="Featured Projects"
        bgWord="PROJECTS"
      />

      {/* 3x2 Grid: 5 Featured Projects + 1 All Projects Card */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_FIVE.map((project) => (
          <div key={project.id} className="reveal-item">
            <ProjectCard project={project} compact />
          </div>
        ))}

        {/* 6th Card: Link to dedicated /projects page */}
        <div className="reveal-item">
          <Link
            href="/projects"
            className="portfolio-card group flex h-full min-h-[248px] flex-col justify-between rounded-2xl border border-[#ff0f55]/40 bg-[#111116] p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff0f55]/40 bg-[#ff0f55]/15 text-[#ff0f55]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="rounded-full border border-[#ff0f55]/40 bg-[#ff0f55]/10 px-3 py-1 font-mono text-xs font-semibold text-[#ff0f55]">
                +{PROJECTS.length - FEATURED_FIVE.length} more
              </span>
            </div>

            <div className="my-4">
              <h3 className="font-display text-2xl font-bold text-white">
                Explore All {PROJECTS.length} Projects
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#d4d4de]">
                Browse the complete archive across Laravel, CodeIgniter,
                React/Node, WordPress, Shopify, and n8n automation.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ff0f55]">
              <span>View All Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
