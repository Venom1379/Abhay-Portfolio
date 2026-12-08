"use client";

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  bgWord: string;
}

export default function SectionHeader({
  id,
  eyebrow,
  title,
  bgWord,
}: SectionHeaderProps) {
  return (
    <div className="relative mb-6 sm:mb-8">
      <span
        aria-hidden="true"
        className="font-display text-stroke-subtle pointer-events-none absolute -top-5 left-0 select-none text-5xl font-bold uppercase leading-none tracking-tight sm:-top-7 sm:text-7xl lg:text-8xl"
      >
        {bgWord}
      </span>

      <div className="reveal-item relative z-10 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-[#ff0f55]">
        <span className="h-px w-8 bg-[#ff0f55]" />
        <span>{eyebrow}</span>
      </div>

      <h2
        id={id}
        className="reveal-item font-display relative z-10 mt-1.5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
    </div>
  );
}
