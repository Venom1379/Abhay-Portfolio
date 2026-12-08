"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/content";
import ProjectCard from "./ProjectCard";

interface AllProjectsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onPauseLenis: (paused: boolean) => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

const FILTER_CHIPS = [
  "All",
  "Laravel",
  "CodeIgniter",
  "WordPress",
  "Shopify",
  "React/Node",
  "Automation",
] as const;

type FilterChip = (typeof FILTER_CHIPS)[number];

function matchesFilter(project: ProjectCaseStudy, filter: FilterChip): boolean {
  if (filter === "All") return true;
  if (filter === "React/Node") return project.stackGroup === "React / Node";
  if (filter === "Automation") {
    return project.technologies.some(
      (t) =>
        t.toLowerCase().includes("n8n") ||
        t.toLowerCase().includes("ai apis") ||
        t.toLowerCase().includes("whatsapp")
    );
  }
  return project.stackGroup === filter;
}

export default function AllProjectsOverlay({
  isOpen,
  onClose,
  onPauseLenis,
  returnFocusRef,
}: AllProjectsOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterChip>("All");

  const filteredProjects = useMemo(
    () => PROJECTS.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter]
  );

  // Lock body scroll, pause Lenis, animate curtain slide-up, and handle focus trap + Esc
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

    // Focus close button on open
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

  // Animate cards on filter change
  useEffect(() => {
    if (!isOpen || !gridRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const cards = gridRef.current.querySelectorAll<HTMLElement>(".overlay-card");
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { y: 18, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.38,
        stagger: 0.03,
        ease: "power2.out",
        overwrite: "auto",
      }
    );
  }, [activeFilter, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="All 17 Production Projects"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-md"
    >
      <div
        ref={panelRef}
        className="relative flex h-[94vh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-white/15 bg-[#09090c] shadow-2xl"
      >
        {/* Top Bar + Filter Chips */}
        <div className="border-b border-white/10 bg-[#0d0d12]/95 px-6 py-5 sm:px-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#ff0f55]">
                Complete Archive ({filteredProjects.length} / {PROJECTS.length})
              </p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                All Production Projects
              </h2>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close all projects overlay"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#16161f] text-white transition-colors hover:border-[#ff0f55] hover:bg-[#ff0f55]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="mx-auto mt-4 flex max-w-6xl flex-wrap gap-2"
          >
            {FILTER_CHIPS.map((chip) => {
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
        </div>

        {/* Scrollable Grid */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-6 py-8 sm:px-10"
        >
          <div
            ref={gridRef}
            className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => (
              <div key={project.id} className="overlay-card">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
