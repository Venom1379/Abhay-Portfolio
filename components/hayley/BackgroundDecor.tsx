"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BackgroundDecor() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(".hayley-parallax-slow", {
        y: -45,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }, layerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Half-cut gold circle on the left edge */}
      <div className="hayley-parallax-slow absolute -left-24 top-1/3 h-44 w-44 rounded-full bg-[#b89b5e]/20 sm:-left-28 sm:h-64 sm:w-64" />

      {/* Large terracotta circle cropped at bottom right */}
      <div className="hayley-parallax-slow absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#c4644f]/20 sm:-bottom-32 sm:-right-32 sm:h-96 sm:w-96" />

      {/* Faint SVG curved lines & hollow circles (~6% opacity) */}
      <svg
        className="hayley-parallax-slow absolute inset-0 h-full w-full opacity-[0.06]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-60 210 C 260 120, 520 340, 860 220 C 1140 120, 1320 260, 1520 180"
          stroke="#111111"
          strokeWidth="1.5"
        />
        <path
          d="M-80 680 C 240 560, 560 760, 920 610 C 1180 500, 1360 660, 1500 580"
          stroke="#111111"
          strokeWidth="1.5"
        />
        <circle cx="290" cy="185" r="7" stroke="#111111" strokeWidth="1.5" />
        <circle cx="860" cy="220" r="10" stroke="#111111" strokeWidth="1.5" />
        <circle cx="520" cy="675" r="8" stroke="#111111" strokeWidth="1.5" />
        <circle cx="1160" cy="560" r="6" stroke="#111111" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
