"use client";

import { NAV_SECTIONS } from "@/data/content";

interface DotNavProps {
  activeSection: number;
  onNavigate: (index: number) => void;
  isDarkSurface?: boolean;
}

export default function DotNav({
  activeSection,
  onNavigate,
  isDarkSurface = false,
}: DotNavProps) {
  return (
    <nav
      aria-label="Section dot navigation"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 lg:flex"
    >
      {NAV_SECTIONS.map((section, index) => {
        const isActive = activeSection === index;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onNavigate(index)}
            aria-label={`Jump to ${section.label}`}
            aria-current={isActive ? "step" : undefined}
            className="group flex items-center gap-3 py-0.5 focus-visible:outline-none"
          >
            <span
              className={`pointer-events-none rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-200 ${
                isDarkSurface
                  ? "bg-white/15 text-white backdrop-blur-sm"
                  : "border border-[#111111]/10 bg-white/95 text-[#9a7d3f]"
              } ${
                isActive
                  ? "translate-x-0 opacity-100"
                  : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? isDarkSurface
                    ? "h-3 w-3 bg-white ring-2 ring-white/40 ring-offset-2 ring-offset-[#bd6654]"
                    : "h-3 w-3 bg-[#b89b5e] ring-2 ring-[#b89b5e]/40 ring-offset-2 ring-offset-[#f6f4ef]"
                  : isDarkSurface
                  ? "h-2 w-2 bg-white/40 group-hover:scale-125 group-hover:bg-white"
                  : "h-2 w-2 bg-[#111111]/20 group-hover:scale-125 group-hover:bg-[#111111]/60"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
