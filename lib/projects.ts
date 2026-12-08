import type { ProjectCaseStudy } from "@/data/content";

export const PROJECT_FILTERS = [
  "All",
  "Laravel",
  "CodeIgniter",
  "WordPress",
  "Shopify",
  "React/Node",
  "Automation",
] as const;

export type ProjectFilterChip = (typeof PROJECT_FILTERS)[number];

export function filterProjects(
  projects: ProjectCaseStudy[],
  filter: ProjectFilterChip
): ProjectCaseStudy[] {
  if (filter === "All") return projects;
  if (filter === "React/Node") {
    return projects.filter((p) => p.stackGroup === "React / Node");
  }
  if (filter === "Automation") {
    return projects.filter((p) =>
      p.technologies.some(
        (t) =>
          t.toLowerCase().includes("n8n") ||
          t.toLowerCase().includes("ai apis") ||
          t.toLowerCase().includes("whatsapp")
      )
    );
  }
  return projects.filter((p) => p.stackGroup === filter);
}

export function getProjectInitials(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "PR";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}
