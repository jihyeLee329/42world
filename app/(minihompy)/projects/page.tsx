import { Metadata } from "next";
import ProjectCard from "./components/ProjectCard";
import { projects } from "./data";

export const metadata: Metadata = {
  title: "프로젝트 리스트",
  description: "프로젝트 리스트 페이지",
};

export default function ProjectsPage() {
  return (
    <div className="grid grid-cols-3 gap-5 p-5">
      {projects.map((project) => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  )
}