"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Layers } from "lucide-react";
import { PROJECTS } from "@/data/content";
import {
  PROJECT_FILTERS,
  filterProjects,
  type ProjectFilterChip,
} from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import ThemeToggle from "./ThemeToggle";

export default function AllProjectsPageView() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterChip>("All");

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, activeFilter),
    [activeFilter]
  );

  return (
    <div className="min-h-screen bg-[#09090c] text-[#f5f5f7]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#14141b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#ff0f55] hover:bg-[#ff0f55]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 font-mono text-xs text-[#9b9ba8] sm:inline-flex">
              <Layers className="h-3.5 w-3.5 text-[#ff0f55]" aria-hidden="true" />
              {filteredProjects.length} / {PROJECTS.length} Projects
            </span>
            <ThemeToggle compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-[#ff0f55]">
          <span className="h-px w-8 bg-[#ff0f55]" />
          <span>Complete Archive</span>
        </div>

        <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          All {PROJECTS.length} Production Projects
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#9b9ba8] sm:text-base">
          Filter by stack or open any project to view its full case study,
          architecture endpoint, and live site.
        </p>

        {/* Filter Chips */}
        <div
          role="tablist"
          aria-label="Filter projects by technology"
          className="mt-6 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((chip) => {
            const selected = activeFilter === chip;
            return (
              <button
                key={chip}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(chip)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  selected
                    ? "border-[#ff0f55] bg-[#ff0f55] text-white shadow-[0_0_16px_rgba(255,15,85,0.4)]"
                    : "border-white/10 bg-[#14141c] text-[#9b9ba8] hover:border-white/30 hover:text-white"
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>
    </div>
  );
}
