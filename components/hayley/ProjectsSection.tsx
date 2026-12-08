"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/data/content";
import { getProjectInitials } from "@/lib/projects";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import ProjectsOverlay from "./ProjectsOverlay";

interface ProjectsSectionProps {
  isActive: boolean;
  onPauseLenis: (paused: boolean) => void;
}

const FEATURED = PROJECTS.filter((p) => p.featured).slice(0, 6);

export default function ProjectsSection({
  isActive,
  onPauseLenis,
}: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [overlayOpen, setOverlayOpen] = useState(false);

  useSectionReveal(sectionRef, isActive);

  const project = FEATURED[activeIndex];

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % FEATURED.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + FEATURED.length) % FEATURED.length);
  };

  useEffect(() => {
    if (!slideRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.fromTo(
      slideRef.current,
      { x: direction * 28, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
    );
  }, [activeIndex, direction]);

  return (
    <div ref={sectionRef} className="relative mx-auto w-full max-w-6xl text-white">
      {/* Top Row: FEATURED WORKS + Project Index / Stack */}
      <div className="reveal-item mb-8 flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.26em] text-white/90">
          FEATURED WORKS
        </p>

        <div className="text-right">
          <span className="block font-mono text-[11px] text-white/75">
            0{activeIndex + 1} / 0{FEATURED.length}
          </span>
          <span className="hayley-display text-xs font-extrabold uppercase tracking-wider text-white">
            {project.stackGroup}
          </span>
        </div>
      </div>

      {/* Carousel Body */}
      <div
        ref={slideRef}
        className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
      >
        {/* Left: Huge White Uppercase Title, Description, Techs, Buttons */}
        <div className="lg:col-span-6">
          <h2
            id="hayley-projects-heading"
            className="hayley-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {project.name}
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
            {project.contribution}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hayley-pill-btn inline-flex items-center gap-2 rounded-full bg-[#5ea892] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md hover:bg-[#4d937e]"
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOverlayOpen(true)}
              className="text-xs font-bold uppercase tracking-[0.14em] text-white underline decoration-white/60 underline-offset-4 transition-opacity hover:opacity-80"
            >
              SEE ALL {PROJECTS.length} PROJECTS
            </button>
          </div>
        </div>

        {/* Right: Tilted Large Project Preview Card */}
        <div className="flex items-center justify-center lg:col-span-6">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name}`}
            className="group relative block aspect-[16/10] w-full max-w-lg overflow-hidden rounded-2xl border border-white/20 bg-[#141418] shadow-[0_30px_70px_rgba(17,17,17,0.35)] transition-transform duration-500 ease-out lg:-rotate-3 lg:hover:rotate-0"
          >
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#23191e] via-[#17171f] to-[#321714] p-6">
                <span className="hayley-display text-5xl font-extrabold text-[#b89b5e]">
                  {getProjectInitials(project.name)}
                </span>
                <span className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                  {project.stackGroup}
                </span>
              </div>
            )}
          </a>
        </div>
      </div>

      {/* Left / Right Carousel Arrows */}
      <div className="reveal-item mt-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#bd6654]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#bd6654]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {FEATURED.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setDirection(idx > activeIndex ? 1 : -1);
                setActiveIndex(idx);
              }}
              aria-label={`Show ${item.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-7 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      <ProjectsOverlay
        isOpen={overlayOpen}
        onClose={() => setOverlayOpen(false)}
        onPauseLenis={onPauseLenis}
        returnFocusRef={triggerRef}
      />
    </div>
  );
}
