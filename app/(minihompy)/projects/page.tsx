import ProjectCard from "./components/ProjectCard";
import { projects } from "./data";

export default function ProjectsPage() {
  return (
    <div className="grid grid-cols-3 gap-5 p-5">
      {projects.map((project) => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  )
}