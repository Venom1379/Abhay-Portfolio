"use client";

import { Mail, MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/content";

interface SideRailProps {
  activeSection: number;
  isDarkSurface?: boolean;
}

export default function SideRail({
  activeSection,
  isDarkSurface = false,
}: SideRailProps) {
  return (
    <aside
      aria-label="Section indicator and quick contact"
      className="pointer-events-none fixed inset-y-0 left-0 z-30 hidden w-16 flex-col items-center justify-between py-24 lg:flex"
    >
      <div
        className={`hayley-display text-xl font-extrabold transition-colors duration-300 ${
          isDarkSurface ? "text-white" : "text-[#6c6a63]"
        }`}
      >
        {activeSection + 1}
      </div>

      <div className="pointer-events-auto flex flex-col items-center gap-3.5">
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label={`Email ${PROFILE.email}`}
          title="Email"
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            isDarkSurface
              ? "text-white/80 hover:text-white"
              : "text-[#6c6a63] hover:text-[#111111]"
          }`}
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp"
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            isDarkSurface
              ? "text-white/80 hover:text-white"
              : "text-[#6c6a63] hover:text-[#111111]"
          }`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
