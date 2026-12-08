"use client";

import type { RefObject } from "react";
import { Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/content";

interface TopBarProps {
  onLogoClick: () => void;
  onOpenMenu: () => void;
  menuOpen: boolean;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  isDarkSurface?: boolean;
}

export default function TopBar({
  onLogoClick,
  onOpenMenu,
  menuOpen,
  menuButtonRef,
  isDarkSurface = false,
}: TopBarProps) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 transition-colors duration-300 lg:px-12 lg:py-6 ${
        isDarkSurface ? "text-white" : "text-[#111111]"
      }`}
    >
      <div className="flex items-center gap-8">
        <button
          type="button"
          onClick={onLogoClick}
          className={`hayley-display text-left text-base font-extrabold uppercase tracking-[0.14em] transition-colors sm:text-lg ${
            isDarkSurface
              ? "text-white hover:text-white/80"
              : "text-[#111111] hover:text-[#9a7d3f]"
          }`}
        >
          {PROFILE.name}
        </button>

        <div
          className={`hidden text-[10px] font-bold uppercase leading-tight tracking-[0.2em] transition-colors lg:block ${
            isDarkSurface ? "text-white/75" : "text-[#6c6a63]"
          }`}
        >
          <span className="block">WEB DEVELOPER</span>
          <span className="block">BACKEND ENGINEER</span>
        </div>
      </div>

      <div className="flex items-center gap-7">
        <div
          className={`hidden items-center gap-5 text-[11px] font-bold uppercase tracking-wider lg:flex ${
            isDarkSurface ? "text-white" : "text-[#111111]"
          }`}
        >
          <a
            href={`tel:+91${PROFILE.phoneRaw}`}
            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CALL ME. {PROFILE.phoneDisplay}</span>
          </a>
          <span aria-hidden="true" className="opacity-30">
            /
          </span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PROFILE.email}</span>
          </a>
        </div>

        {/* Minimal Two-line Hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onOpenMenu}
          aria-expanded={menuOpen}
          aria-label="Open navigation menu"
          className="group flex h-10 w-10 flex-col items-end justify-center gap-1.5"
        >
          <span
            className={`block h-[2px] w-6 transition-all duration-200 group-hover:w-4 ${
              isDarkSurface ? "bg-white" : "bg-[#111111]"
            }`}
          />
          <span
            className={`block h-[2px] w-4 transition-all duration-200 group-hover:w-6 ${
              isDarkSurface ? "bg-white" : "bg-[#111111]"
            }`}
          />
        </button>
      </div>
    </header>
  );
}
