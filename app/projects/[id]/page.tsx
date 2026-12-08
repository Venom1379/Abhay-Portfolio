import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROFILE, PROJECTS } from "@/data/content";
import ProjectDetailView from "@/components/ProjectDetailView";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return {
      title: `Project Not Found — ${PROFILE.name}`,
    };
  }

  return {
    title: `${project.name} — ${PROFILE.name}`,
    description: project.contribution,
    openGraph: {
      title: `${project.name} — ${PROFILE.name}`,
      description: project.contribution,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = PROJECTS.findIndex((p) => p.id === id);

  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const prevProject = index > 0 ? PROJECTS[index - 1] : null;
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

  return (
    <ProjectDetailView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
