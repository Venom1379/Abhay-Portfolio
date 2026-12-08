"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Puzzle,
  Terminal,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/content";
import { getProjectInitials } from "@/lib/projects";
import ThemeToggle from "./ThemeToggle";

interface ProjectDetailViewProps {
  project: ProjectCaseStudy;
  prevProject: ProjectCaseStudy | null;
  nextProject: ProjectCaseStudy | null;
}

export default function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const gallery =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : project.image
      ? [{ label: project.name, image: project.image, sourceUrl: project.liveUrl }]
      : [];

  const [activeShot, setActiveShot] = useState(0);
  const currentShot = gallery[activeShot] ?? null;

  return (
    <div className="min-h-screen bg-[#09090c] text-[#f5f5f7]">
      {/* Top Bar */}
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
            <ThemeToggle compact />
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ff0f55] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,15,85,0.35)] transition-colors hover:bg-[#e60b4c]"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#ff0f55]">
          <span>Case Study {project.index}</span>
          <span className="h-px w-8 bg-[#ff0f55]" />
          <span>{project.stackGroup}</span>
        </div>

        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {project.name}
        </h1>
        <p className="mt-2 text-sm font-medium text-[#9b9ba8] sm:text-base">
          {project.category}
        </p>

        {/* Action Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff0f55] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(255,15,85,0.35)] transition-transform hover:-translate-y-0.5 hover:bg-[#e60b4c]"
            >
              <span>Visit {project.browserUrl}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {project.extensionUrl && (
            <a
              href={project.extensionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#14141b] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#ff0f55]"
            >
              <Puzzle className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
              <span>Chrome Web Store</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#14141b] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#ff0f55]"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Preview Image / Gallery */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#111116]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="font-mono text-xs text-[#9b9ba8]">
              {currentShot ? currentShot.label : project.browserUrl}
            </span>
            <span className="font-mono text-[11px] text-[#ff0f55]">
              {project.uiModuleLabel}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full bg-[#0d0d13]">
            {currentShot ? (
              <Image
                src={currentShot.image}
                alt={`${project.name} - ${currentShot.label}`}
                fill
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover object-top"
                priority
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191420] via-[#101016] to-[#260b16] p-8">
                <span className="font-display text-6xl font-bold tracking-widest text-white">
                  {getProjectInitials(project.name)}
                </span>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-[#9b9ba8]">
                  {project.browserUrl}
                </p>
              </div>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
              {gallery.map((shot, idx) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => setActiveShot(idx)}
                  className={`rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                    idx === activeShot
                      ? "border-[#ff0f55] bg-[#ff0f55] text-white"
                      : "border-white/10 bg-[#14141b] text-[#9b9ba8] hover:text-white"
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Metrics & Endpoint Hint */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.uiModuleMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/10 bg-[#111116] p-5"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#9b9ba8]">
                {metric.label}
              </div>
              <div className="font-display mt-1 text-2xl font-bold text-white">
                {metric.value}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-white/10 bg-[#111116] p-5">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9b9ba8]">
              <Terminal className="h-3.5 w-3.5 text-[#ff0f55]" aria-hidden="true" />
              <span>Architecture Endpoint</span>
            </div>
            <div className="mt-2 truncate font-mono text-xs font-semibold text-[#ff0f55]">
              {project.endpointHint}
            </div>
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-2xl border border-white/10 bg-[#111116] p-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Business Problem
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9b9ba8] sm:text-base">
                {project.businessProblem}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111116] p-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Technical Solution
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9b9ba8] sm:text-base">
                {project.technicalSolution}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111116] p-6">
              <h2 className="font-display text-2xl font-bold text-white">
                My Contribution
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9b9ba8] sm:text-base">
                {project.contribution}
              </p>
            </section>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-2xl border border-white/10 bg-[#111116] p-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Key Features
              </h2>
              <ul className="mt-4 space-y-3">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#d4d4de]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ff0f55]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111116] p-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#181822] px-3 py-1 text-xs font-medium text-[#d4d4de]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Prev / Next Project Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="portfolio-card flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111116] p-5"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-[#ff0f55]" aria-hidden="true" />
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9b9ba8]">
                  Previous Project
                </div>
                <div className="font-display truncate text-lg font-bold text-white">
                  {prevProject.name}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.id}`}
              className="portfolio-card flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111116] p-5 text-right"
            >
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9b9ba8]">
                  Next Project
                </div>
                <div className="font-display truncate text-lg font-bold text-white">
                  {nextProject.name}
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#ff0f55]" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
