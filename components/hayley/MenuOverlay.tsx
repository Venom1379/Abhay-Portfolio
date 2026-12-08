"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { NAV_SECTIONS, PROFILE } from "@/data/content";

interface MenuOverlayProps {
  isOpen: boolean;
  activeSection: number;
  onClose: () => void;
  onSelectSection: (index: number) => void;
  onPauseLenis: (paused: boolean) => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export default function MenuOverlay({
  isOpen,
  activeSection,
  onClose,
  onSelectSection,
  onPauseLenis,
  returnFocusRef,
}: MenuOverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    onPauseLenis(true);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (panelRef.current) {
      const links = panelRef.current.querySelectorAll<HTMLElement>(".hayley-menu-link");
      if (prefersReduced) {
        gsap.set(panelRef.current, { y: "0%", opacity: 1 });
        gsap.set(links, { y: 0, opacity: 1 });
      } else {
        gsap.fromTo(
          panelRef.current,
          { y: "-100%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.45, ease: "power3.out" }
        );
        gsap.fromTo(
          links,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            delay: 0.15,
            ease: "power3.out",
          }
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

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Hayley Navigation Menu"
      data-lenis-prevent
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] px-6 py-8 text-[#f6f4ef] sm:px-12"
    >
      <div className="flex items-center justify-between">
        <span className="hayley-display text-lg font-extrabold uppercase tracking-[0.14em] text-[#b89b5e]">
          {PROFILE.name}
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#b89b5e] hover:text-[#b89b5e]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Overlay section navigation" className="my-auto">
        <ul className="mx-auto max-w-2xl space-y-3">
          {NAV_SECTIONS.map((section, index) => {
            const isActive = activeSection === index;
            return (
              <li key={section.id} className="hayley-menu-link">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectSection(index);
                  }}
                  className={`group flex w-full items-baseline justify-between border-b border-white/10 py-3 text-left transition-colors ${
                    isActive
                      ? "text-[#b89b5e]"
                      : "text-[#f6f4ef] hover:text-[#b89b5e]"
                  }`}
                >
                  <span className="hayley-display text-3xl font-extrabold uppercase tracking-wide sm:text-5xl">
                    {section.label}
                  </span>
                  <span className="font-mono text-sm text-[#b89b5e]">
                    0{index + 1}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-white/70">
        <span>{PROFILE.location}</span>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#b89b5e]"
          >
            {PROFILE.email}
          </a>
          <a
            href={`tel:+91${PROFILE.phoneRaw}`}
            className="transition-colors hover:text-[#b89b5e]"
          >
            {PROFILE.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
