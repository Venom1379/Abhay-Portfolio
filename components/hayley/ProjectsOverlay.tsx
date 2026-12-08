"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS } from "@/data/content";
import {
  PROJECT_FILTERS,
  filterProjects,
  getProjectInitials,
  type ProjectFilterChip,
} from "@/lib/projects";

interface ProjectsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onPauseLenis: (paused: boolean) => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export default function ProjectsOverlay({
  isOpen,
  onClose,
  onPauseLenis,
  returnFocusRef,
}: ProjectsOverlayProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterChip>("All");

  const filtered = useMemo(
    () => filterProjects(PROJECTS, activeFilter),
    [activeFilter]
  );

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    onPauseLenis(true);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (panelRef.current) {
      if (prefersReduced) {
        gsap.set(panelRef.current, { y: "0%", opacity: 1 });
      } else {
        gsap.fromTo(
          panelRef.current,
          { y: "100%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.45, ease: "power3.out" }
        );
      }
    }

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const triggerEl = returnFocusRef.current;

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      onPauseLenis(false);
      triggerEl?.focus();
    };
  }, [isOpen, onClose, onPauseLenis, returnFocusRef]);

  useEffect(() => {
    if (!isOpen || !gridRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const cards = gridRef.current.querySelectorAll<HTMLElement>(".hayley-ov-card");
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.03,
        ease: "power2.out",
        overwrite: "auto",
      }
    );
  }, [activeFilter, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label="All 17 Production Projects"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111111]/60 backdrop-blur-sm"
    >
      <div
        ref={panelRef}
        className="flex h-[94vh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-[#111111]/15 bg-[#f6f4ef] shadow-2xl"
      >
        <div className="border-b border-[#111111]/10 bg-white/90 px-6 py-5 sm:px-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9a7d3f]">
                COMPLETE ARCHIVE ({filtered.length} / {PROJECTS.length})
              </p>
              <h2 className="hayley-display text-2xl font-extrabold uppercase text-[#111111] sm:text-3xl">
                All Production Projects
              </h2>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close projects archive"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/15 bg-[#f6f4ef] text-[#111111] transition-colors hover:border-[#c4644f] hover:bg-[#c4644f] hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="mx-auto mt-4 flex max-w-6xl flex-wrap gap-2"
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
                  className={`rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    selected
                      ? "border-[#5ea892] bg-[#5ea892] text-white"
                      : "border-[#111111]/15 bg-white text-[#5a5852] hover:border-[#9a7d3f] hover:text-[#111111]"
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-6 py-8 sm:px-10"
        >
          <div
            ref={gridRef}
            className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project) => (
              <article
                key={project.id}
                className="hayley-ov-card hayley-card flex flex-col rounded-2xl border border-[#111111]/10 bg-white"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block h-44 w-full overflow-hidden rounded-t-2xl border-b border-[#111111]/10 bg-[#efece4]"
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#efece4] via-[#f6f4ef] to-[#e9d8cf] p-4">
                      <span className="hayley-display text-3xl font-extrabold text-[#c4644f]">
                        {getProjectInitials(project.name)}
                      </span>
                      <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#9a7d3f]">
                        {project.stackGroup}
                      </span>
                    </div>
                  )}
                </a>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9a7d3f]">
                      {project.stackGroup}
                    </span>
                    <h3 className="hayley-display mt-1 text-lg font-extrabold text-[#111111]">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5a5852]">
                      {project.contribution}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#111111]/10 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[#f6f4ef] px-2.5 py-0.5 text-[10px] font-semibold text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#5ea892] hover:text-[#4d937e]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
