"use client";

import { useEffect, useState } from "react";

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useTypingRoles(roles: string[], reducedMotion: boolean): string {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || roles.length === 0) return;

    const currentRole = roles[roleIndex];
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
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 180);
    }

    return () => clearTimeout(timeoutId);
  }, [charCount, isDeleting, roleIndex, roles, reducedMotion]);

  if (reducedMotion || roles.length === 0) {
    return roles[roles.length - 1] ?? "";
  }

  return roles[roleIndex].slice(0, charCount);
}

export function useTypingCode(snippet: string, reducedMotion: boolean): {
  text: string;
  isComplete: boolean;
} {
  const [codeLength, setCodeLength] = useState(0);

  useEffect(() => {
    if (reducedMotion || codeLength >= snippet.length) return;

    const timer = setTimeout(() => {
      setCodeLength((prev) => Math.min(snippet.length, prev + 3));
    }, 22);

    return () => clearTimeout(timer);
  }, [codeLength, snippet.length, reducedMotion]);

  if (reducedMotion) {
    return { text: snippet, isComplete: true };
  }

  return {
    text: snippet.slice(0, codeLength),
    isComplete: codeLength >= snippet.length,
  };
}
