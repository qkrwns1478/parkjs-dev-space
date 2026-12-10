import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectArchive from "./ProjectArchive";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return <ProjectArchive projects={projects.filter((p) => p.active)} />;
}
