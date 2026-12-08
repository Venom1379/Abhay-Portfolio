import type { Metadata } from "next";
import { PROFILE, PROJECTS } from "@/data/content";
import AllProjectsPageView from "@/components/AllProjectsPageView";

export const metadata: Metadata = {
  title: `All ${PROJECTS.length} Projects — ${PROFILE.name}`,
  description: `Explore all ${PROJECTS.length} production web applications built by ${PROFILE.name} across Laravel, PHP, CodeIgniter, React, Node.js, WordPress, Shopify, and n8n.`,
};

export default function AllProjectsPage() {
  return <AllProjectsPageView />;
}
