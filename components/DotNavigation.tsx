"use client";

import { NAV_SECTIONS } from "@/data/content";

interface DotNavigationProps {
  activeSection: number;
  onNavigate: (index: number) => void;
}

export default function DotNavigation({
  activeSection,
  onNavigate,
}: DotNavigationProps) {
  return (
    <nav
      aria-label="Section progress navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 lg:flex"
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
              className={`pointer-events-none rounded-full bg-[#14141b]/95 px-2.5 py-0.5 text-[11px] font-medium tracking-wider uppercase transition-all duration-200 border border-white/10 ${
                isActive
                  ? "translate-x-0 opacity-100 text-white"
                  : "translate-x-2 opacity-0 text-[#9b9ba8] group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-3.5 w-3.5 bg-[#ff0f55] shadow-[0_0_12px_rgba(255,15,85,0.85)] ring-2 ring-[#ff0f55]/40 ring-offset-2 ring-offset-[#09090c]"
                  : "h-2.5 w-2.5 bg-white/25 group-hover:scale-125 group-hover:bg-white/70"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
