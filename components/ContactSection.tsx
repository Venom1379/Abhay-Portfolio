"use client";

import { useRef, useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Copy,
  Check,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import SectionHeader from "./SectionHeader";

interface ContactSectionProps {
  isActive: boolean;
}

export default function ContactSection({ isActive }: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  useSectionReveal(sectionRef, isActive);

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <div
      ref={sectionRef}
      className="mx-auto flex w-full max-w-6xl flex-col justify-between"
    >
      <div>
        <SectionHeader
          id="contact-heading"
          eyebrow="CONTACT"
          title="Let's work together"
          bgWord="CONTACT"
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Role Availability + Clickable Contact Cards */}
          <div className="space-y-3 lg:col-span-5">
            <p className="reveal-item text-sm leading-relaxed text-[#9b9ba8]">
              Open to full-time, remote, and hybrid Web Developer and Backend Engineer roles. Reach out directly via email, phone, or WhatsApp.
            </p>

            <div className="reveal-item grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="portfolio-card flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#111116]/90 p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff0f55]/15 text-[#ff0f55]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#9b9ba8]">
                    Email
                  </div>
                  <div className="truncate text-sm font-medium text-white">
                    {PROFILE.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:+91${PROFILE.phoneRaw}`}
                className="portfolio-card flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#111116]/90 p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff0f55]/15 text-[#ff0f55]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#9b9ba8]">
                    Phone
                  </div>
                  <div className="text-sm font-medium text-white">
                    {PROFILE.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#111116]/90 p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff0f55]/15 text-[#ff0f55]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#9b9ba8]">
                    WhatsApp
                  </div>
                  <div className="text-sm font-medium text-white">
                    Message on WhatsApp
                  </div>
                </div>
              </a>

              <div className="portfolio-card flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#111116]/90 p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff0f55]/15 text-[#ff0f55]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#9b9ba8]">
                    Location
                  </div>
                  <div className="text-sm font-medium text-white">
                    {PROFILE.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct Connect & Role Focus Card */}
          <div className="reveal-item lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111116]/95 p-6 shadow-xl sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Available for Full-Time, Remote &amp; Hybrid Roles</span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {PROFILE.role}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#9b9ba8]">
                  {PROFILE.introduction}
                </p>

                <div className="mt-5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#9b9ba8]">
                    Core Focus
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROFILE.coreFocus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-[#181822] px-3 py-1 text-xs font-medium text-[#d4d4de]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff0f55] px-6 py-3 text-xs font-semibold text-white shadow-[0_0_24px_rgba(255,15,85,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#e60b4c]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#14141b] px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-[#ff0f55]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#ff0f55]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.resumePath}
                  download="Abhay-Patel-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#14141b] px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-[#ff0f55]"
                >
                  <Download className="h-3.5 w-3.5 text-[#ff0f55]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Line */}
      <footer className="reveal-item mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#9b9ba8]">
        <p>&copy; 2026 {PROFILE.name}</p>
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="transition-colors hover:text-[#ff0f55]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
