"use client";

import { useCallback, useState } from "react";
import gsap from "gsap";
import type { StatCounter } from "@/data/content";

function parseStatValue(value: string): {
  target: number;
  decimals: number;
  suffix: string;
} {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, decimals: 0, suffix: value };
  const numStr = match[1];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return {
    target: parseFloat(numStr),
    decimals,
    suffix: match[2] ?? "",
  };
}

export function useCountUp(stats: StatCounter[]) {
  const [displayStats, setDisplayStats] = useState<string[]>(() =>
    stats.map((s) => s.value)
  );

  const runCounters = useCallback(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setDisplayStats(stats.map((s) => s.value));
      return;
    }

    stats.forEach((stat, idx) => {
      const { target, decimals, suffix } = parseStatValue(stat.value);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.15,
        delay: 0.15 + idx * 0.1,
        ease: "power2.out",
        onUpdate: () => {
          const formatted =
            decimals > 0
              ? obj.val.toFixed(decimals)
              : Math.round(obj.val).toString();
          setDisplayStats((prev) => {
            const next = [...prev];
            next[idx] = `${formatted}${suffix}`;
            return next;
          });
        },
      });
    });
  }, [stats]);

  return { displayStats, runCounters };
}
