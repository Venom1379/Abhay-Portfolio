"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";

export function useSectionReveal(
  containerRef: RefObject<HTMLElement | null>,
  isActive: boolean,
  onActivate?: () => void
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !isActive) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const items = el.querySelectorAll<HTMLElement>(".reveal-item");

    if (prefersReduced) {
      if (items.length > 0) {
        gsap.set(items, { opacity: 1, y: 0, x: 0, scale: 1 });
      }
      onActivate?.();
      return;
    }

    if (items.length > 0) {
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }

    onActivate?.();
  }, [containerRef, isActive, onActivate]);
}
