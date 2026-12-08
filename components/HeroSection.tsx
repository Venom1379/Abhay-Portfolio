"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download, FileCode2 } from "lucide-react";
import { PROFILE, TYPING_ROLES } from "@/data/content";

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
  { label: "Laravel", position: "-top-4 left-2 sm:-left-4", delay: "0s" },
  { label: "React", position: "-top-5 right-4 sm:right-6", delay: "0.9s" },
  { label: "Node.js", position: "top-1/3 right-0 sm:-right-3", delay: "1.6s" },
  { label: "MySQL", position: "-bottom-4 right-6 sm:right-10", delay: "2.2s" },
  { label: "n8n", position: "-bottom-4 left-6 sm:left-8", delay: "1.2s" },
  { label: "Shopify", position: "top-1/2 left-0 sm:-left-4", delay: "2.8s" },
];

export default function HeroSection({ onViewProjects }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [codeLength, setCodeLength] = useState(PHP_SNIPPET.length);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setCodeLength(PHP_SNIPPET.length);
      } else {
        setCodeLength(0);
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Typing effect for role cycling
  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = TYPING_ROLES[roleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < currentRole.length) {
      timeoutId = setTimeout(() => setCharCount((c) => c + 1), 68);
    } else if (!isDeleting && charCount === currentRole.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && charCount > 0) {
      timeoutId = setTimeout(() => setCharCount((c) => c - 1), 38);
    } else {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      }, 180);
    }

    return () => clearTimeout(timeoutId);
  }, [charCount, isDeleting, roleIndex, reducedMotion]);

  // Typing effect for the AbhayPatel.php code snippet
  useEffect(() => {
    if (reducedMotion || codeLength >= PHP_SNIPPET.length) return;

    const timer = setTimeout(() => {
      setCodeLength((prev) => Math.min(PHP_SNIPPET.length, prev + 3));
    }, 22);

    return () => clearTimeout(timer);
  }, [codeLength, reducedMotion]);

  const displayedRole = reducedMotion
    ? TYPING_ROLES[TYPING_ROLES.length - 1]
    : TYPING_ROLES[roleIndex].slice(0, charCount);

  const displayedCode = reducedMotion
    ? PHP_SNIPPET
    : PHP_SNIPPET.slice(0, codeLength);

  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-center">
      {/* Large outlined background text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 hidden select-none lg:block"
      >
        <span className="font-display text-stroke-subtle text-[clamp(4.5rem,9.5vw,9.5rem)] font-bold leading-none tracking-tight uppercase">
          WEB DEVELOPER
        </span>
      </div>

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Intro, Typing Headline, CTAs */}
        <div className="lg:col-span-6">
          <div className="reveal-item inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#14141b]/80 px-4 py-1.5 text-xs font-medium tracking-widest text-[#ff0f55] uppercase backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#ff0f55] shadow-[0_0_8px_#ff0f55]" />
            <span>Hello</span>
          </div>

          <h1
            id="home-heading"
            className="reveal-item font-display mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            I&apos;m {PROFILE.name}, a{" "}
            <span className="mt-1 block min-h-[1.2em] text-[#ff0f55]">
              {displayedRole}
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-1 animate-pulse bg-[#ff0f55]"
                />
              )}
            </span>
          </h1>

          <p className="reveal-item mt-5 max-w-xl text-base leading-relaxed text-[#9b9ba8] sm:text-lg">
            {PROFILE.introduction}
          </p>

          <div className="reveal-item mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onViewProjects}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#ff0f55] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(255,15,85,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e60b4c] hover:shadow-[0_0_34px_rgba(255,15,85,0.6)]"
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href={PROFILE.resumePath}
              download="Abhay-Patel-Resume.pdf"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#14141b]/80 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff0f55] hover:bg-[#ff0f55]/10"
            >
              <Download className="h-4 w-4 text-[#ff0f55]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right: Stylized Code-Editor Card + Floating Tech Chips */}
        <div className="reveal-item relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
          {/* Soft crimson glow behind editor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-[#ff0f55]/18 blur-[80px]"
          />

          <div className="code-window relative rounded-2xl border border-white/15 bg-[#0f0f15]/95 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-md">
            {/* Window Title Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
              </div>

              <div className="flex items-center gap-2 rounded-md border border-white/10 bg-[#171721] px-3 py-1 text-xs font-mono text-[#e2e2ea]">
                <FileCode2 className="h-3.5 w-3.5 text-[#ff0f55]" aria-hidden="true" />
                <span>AbhayPatel.php</span>
              </div>

              <span className="text-[11px] font-mono text-[#9b9ba8]/70">
                PHP 8.3
              </span>
            </div>

            {/* Code Content */}
            <div className="p-5 sm:p-6">
              <pre className="min-h-[260px] overflow-hidden whitespace-pre-wrap break-words font-mono text-[11.5px] leading-6 text-[#d6d6e3] sm:text-[13px]">
                <code>
                  {displayedCode}
                  {!reducedMotion && codeLength < PHP_SNIPPET.length && (
                    <span
                      aria-hidden="true"
                      className="inline-block h-4 w-2 translate-y-0.5 bg-[#ff0f55]"
                    />
                  )}
                </code>
              </pre>
            </div>
          </div>

          {/* Floating Glass Tech Chips */}
          {FLOATING_CHIPS.map((chip) => (
            <div
              key={chip.label}
              aria-hidden="true"
              style={{ animationDelay: chip.delay }}
              className={`float-chip pointer-events-none absolute hidden rounded-full border border-white/15 bg-[#171722]/85 px-3.5 py-1.5 text-xs font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md sm:block ${chip.position}`}
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#ff0f55]" />
              {chip.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
