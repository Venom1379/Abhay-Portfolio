"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  Menu,
  X,
  Download,
} from "lucide-react";
import {
  NAV_SECTIONS,
  PROFILE,
  SOCIAL_LINKS,
  type SocialLink,
} from "@/data/content";
import ThemeToggle from "./ThemeToggle";

interface SidebarProps {
  activeSection: number;
  onNavigate: (index: number) => void;
}

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "email":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
    case "phone":
      return <Phone className="h-4 w-4" aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
    case "github":
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.18-.02-2.14-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.06V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4V9Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
  }
}

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (index: number) => {
    setMobileOpen(false);
    onNavigate(index);
  };

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside
        aria-label="Primary Navigation"
        className="fixed inset-y-0 left-0 z-40 hidden w-[230px] flex-col justify-between border-r border-white/10 bg-[#0c0c10]/90 px-6 py-8 backdrop-blur-md lg:flex"
      >
        <div className="border-b border-white/10 pb-5">
          <p className="font-display text-2xl font-bold tracking-wide text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-widest text-[#ff0f55]">
            {PROFILE.concept}
          </p>
        </div>

        <nav className="my-auto w-full" aria-label="Section links">
          <ul className="space-y-1.5">
            {NAV_SECTIONS.map((section, index) => {
              const isActive = activeSection === index;
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(index)}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-[#ff0f55]/15 text-white"
                        : "text-[#9b9ba8] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-transform duration-200 ${
                          isActive
                            ? "scale-125 bg-[#ff0f55] shadow-[0_0_8px_#ff0f55]"
                            : "bg-white/25 group-hover:bg-white/60"
                        }`}
                      />
                      <span className="font-display text-base tracking-wide">
                        {section.label}
                      </span>
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isActive ? "text-[#ff0f55]" : "text-white/30"
                      }`}
                    >
                      {section.index}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-white/10 pt-5">
          <ThemeToggle />

          <a
            href={PROFILE.resumePath}
            download="Abhay-Patel-Resume.pdf"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#14141b] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-200 hover:border-[#ff0f55] hover:bg-[#ff0f55]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <div className="flex items-center justify-center gap-3 pt-1">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={`${item.label}: ${item.displayValue}`}
                title={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#14141b] text-[#9b9ba8] transition-colors duration-200 hover:border-[#ff0f55] hover:bg-[#ff0f55] hover:text-white"
              >
                <SocialIcon id={item.id} />
              </a>
            ))}
          </div>
          <p className="text-center text-[11px] text-[#9b9ba8]/70">
            {PROFILE.location}
          </p>
        </div>
      </aside>

      {/* Mobile / Tablet Top Bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-white/10 bg-[#09090c]/90 px-5 py-3.5 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => handleLinkClick(0)}
          className="text-left"
        >
          <span className="font-display block text-lg font-bold leading-tight text-white">
            {PROFILE.name}
          </span>
          <span className="block text-[11px] uppercase tracking-wider text-[#ff0f55]">
            {PROFILE.concept}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <ThemeToggle compact />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#14141b] text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#09090c]/95 px-6 pb-8 pt-24 backdrop-blur-lg lg:hidden"
        >
          <nav aria-label="Mobile section links">
            <ul className="space-y-2">
              {NAV_SECTIONS.map((section, index) => {
                const isActive = activeSection === index;
                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(index)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left transition-colors ${
                        isActive
                          ? "bg-[#ff0f55]/15 text-white"
                          : "text-[#9b9ba8] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="font-display text-xl font-semibold tracking-wide">
                        {section.label}
                      </span>
                      <span className="font-mono text-xs text-[#ff0f55]">
                        {section.index}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-white/10 pt-5">
            <a
              href={PROFILE.resumePath}
              download="Abhay-Patel-Resume.pdf"
              className="mb-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#14141b] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#ff0f55] hover:bg-[#ff0f55]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <div className="flex items-center justify-center gap-4">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={`${item.label}: ${item.displayValue}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#14141b] text-white transition-colors hover:border-[#ff0f55] hover:bg-[#ff0f55]"
                >
                  <SocialIcon id={item.id} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
