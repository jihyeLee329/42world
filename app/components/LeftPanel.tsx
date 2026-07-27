'use client'

import { usePathname } from "next/navigation";
import ProfileDefault from "./ProfileDefault";
import ProjectList from "./ProjectList";

export default function LeftPanel(){
  const pathname = usePathname();
  const isProjectsPage = pathname.endsWith('/projects');

  return isProjectsPage ? <ProjectList /> : <ProfileDefault /> 
}