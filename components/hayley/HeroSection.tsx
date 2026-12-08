"use client";

import { ArrowRight, ArrowUpRight, FileCode2 } from "lucide-react";
import { PROFILE, TYPING_ROLES } from "@/data/content";
import {
  useReducedMotion,
  useTypingCode,
  useTypingRoles,
} from "@/hooks/useTypingEffect";

interface HeroSectionProps {
  onViewProjects: () => void;
}

const PHP_SNIPPET = `<?php

namespace App\\Http\\Controllers;

class AbhayPatelController
{
    public function profile(): array
    {
        return [
            'name'       => 'Abhay Patel',
            'role'       => 'Web Developer',
            'experience' => '2.5+ Years',
            'location'   => 'Surat, Gujarat, India',
            'stack'      => [
                'Laravel', 'PHP', 'React',
                'Node.js', 'MySQL',
            ],
        ];
    }
}`;

const FLOATING_CHIPS = [
  { label: "Laravel", position: "-top-3 left-2 sm:-left-4", delay: "0s" },
  { label: "React", position: "-top-4 right-4 sm:right-6", delay: "0.9s" },
  { label: "Node.js", position: "top-1/3 right-0 sm:-right-3", delay: "1.6s" },
  { label: "MySQL", position: "-bottom-3 right-6 sm:right-10", delay: "2.2s" },
  { label: "n8n", position: "-bottom-3 left-6 sm:left-8", delay: "1.2s" },
  { label: "Shopify", position: "top-1/2 left-0 sm:-left-4", delay: "2.8s" },
];

export default function HeroSection({ onViewProjects }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const displayedRole = useTypingRoles(TYPING_ROLES, reducedMotion);
  const { text: displayedCode, isComplete } = useTypingCode(
    PHP_SNIPPET,
    reducedMotion
  );

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-8">
      {/* Left Column */}
      <div className="lg:col-span-6">
        <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#9a7d3f]">
          Portfolio &bull; {PROFILE.location}
        </p>

        <h1
          id="hayley-home-heading"
          className="hayley-display mt-3 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#b89b5e] sm:text-6xl xl:text-7xl"
        >
          <span className="block">ABHAY</span>
          <span className="block">PATEL</span>
        </h1>

        <p className="mt-4 min-h-[1.75rem] text-base font-bold uppercase tracking-[0.12em] text-[#111111] sm:text-xl">
          <span>{displayedRole}</span>
          {!reducedMotion && (
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-[1em] w-[2.5px] translate-y-0.5 animate-pulse bg-[#c4644f]"
            />
          )}
        </p>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5a5852] sm:text-base">
          {PROFILE.introduction}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onViewProjects}
            className="hayley-pill-btn group inline-flex items-center gap-2 rounded-full bg-[#5ea892] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm hover:bg-[#4d937e]"
          >
            <span>VIEW PROJECTS</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hayley-pill-btn group inline-flex items-center gap-2 rounded-full border border-[#111111]/25 bg-transparent px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <span>VIEW RESUME</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right Column: Terracotta Circle + Overlapping Dark Code-Editor Window */}
      <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-6 lg:max-w-none">
        {/* Terracotta Circle */}
        <div
          aria-hidden="true"
          className="absolute h-64 w-64 rounded-full bg-[#c4644f] shadow-[0_24px_60px_rgba(196,100,79,0.28)] sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]"
        />

        {/* Dark Code-Editor Card overlapping the circle */}
        <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#111111]/15 bg-[#141418] text-[#e8e6e1] shadow-[0_28px_70px_rgba(17,17,17,0.28)]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            </div>

            <div className="flex items-center gap-2 rounded-md border border-white/10 bg-[#1e1e26] px-3 py-1 text-xs font-mono text-white">
              <FileCode2 className="h-3.5 w-3.5 text-[#c4644f]" aria-hidden="true" />
              <span>AbhayPatel.php</span>
            </div>

            <span className="text-[11px] font-mono text-white/50">PHP 8.3</span>
          </div>

          <div className="p-5">
            <pre className="min-h-[250px] overflow-hidden whitespace-pre-wrap break-words font-mono text-[11.5px] leading-6 text-[#e4e2dc] sm:text-[12.5px]">
              <code>
                {displayedCode}
                {!reducedMotion && !isComplete && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-4 w-2 translate-y-0.5 bg-[#5ea892]"
                  />
                )}
              </code>
            </pre>
          </div>
        </div>

        {/* Floating Tech Chips */}
        {FLOATING_CHIPS.map((chip) => (
          <div
            key={chip.label}
            aria-hidden="true"
            style={{ animationDelay: chip.delay }}
            className={`hayley-float pointer-events-none absolute z-20 hidden rounded-full border border-[#111111]/10 bg-white/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#111111] shadow-md backdrop-blur-sm sm:block ${chip.position}`}
          >
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#5ea892]" />
            {chip.label}
          </div>
        ))}
      </div>
    </div>
  );
}
