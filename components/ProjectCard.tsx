"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/content";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  compact?: boolean;
}

function getInitials(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "PR";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export default function ProjectCard({
  project,
  compact = false,
}: ProjectCardProps) {
  const initials = getInitials(project.name);
  const visibleTechs = compact
    ? project.technologies.slice(0, 3)
    : project.technologies.slice(0, 5);

  return (
    <article className="portfolio-card group flex flex-col rounded-2xl border border-white/10 bg-[#111116]/95">
      {/* Thumbnail or Generated Placeholder -> opens dedicated /projects/[id] page */}
      <Link
        href={`/projects/${project.id}`}
        aria-label={`View ${project.name} case study`}
        className={`relative block w-full overflow-hidden rounded-t-2xl border-b border-white/10 bg-[#0d0d13] ${
          compact ? "h-32 xl:h-36" : "h-44"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191420] via-[#101016] to-[#260b16] p-4 transition-transform duration-500 ease-out group-hover:scale-105">
            <span className="font-display text-3xl font-bold tracking-widest text-white/90">
              {initials}
            </span>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-black/40 px-2 py-0.5 text-[10px] font-mono text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Hover Dark Overlay + View Details Label */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#09090c]/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff0f55]/60 bg-[#ff0f55] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,15,85,0.45)]">
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className={`flex flex-1 flex-col justify-between ${compact ? "p-4" : "p-5"}`}>
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#ff0f55]">
              {project.stackGroup}
            </span>
            <span className="text-[11px] font-mono text-white/30">
              {project.index}
            </span>
          </div>

          <h3
            className={`font-display mt-1 font-bold text-white line-clamp-1 ${
              compact ? "text-lg" : "text-xl"
            }`}
          >
            <Link
              href={`/projects/${project.id}`}
              className="transition-colors hover:text-[#ff0f55]"
            >
              {project.name}
            </Link>
          </h3>

          <p
            className={`mt-1 text-[#9b9ba8] ${
              compact ? "line-clamp-1 text-xs" : "line-clamp-2 text-sm"
            }`}
          >
            {project.contribution}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/5 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {visibleTechs.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-[#181822] px-2 py-0.5 text-[10px] font-medium text-[#d4d4de]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 p-1.5 text-[#9b9ba8] transition-colors hover:border-[#ff0f55] hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.18-.02-2.14-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-[#ff0f55]"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#ff0f55]" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
