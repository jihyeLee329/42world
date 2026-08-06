import Jins from "../components/Jins";
import Andar from "../components/Andar";
import FrancisParker from "../components/Francis-parker";
import Ohora from "../components/Ohora";
import Quadminers from "../components/Quadminers";
import { Metadata } from "next";

const pages = {
  jins: Jins,
  quadminers: Quadminers,
  andar: Andar,
  ohora: Ohora,
  "francis-parker": FrancisParker,
};

const projectMetadata = {
  jins: {
    title: "JINS",
    description: "진즈홀딩스 브랜드 소개 페이지",
  },
  quadminers: {
    title: "쿼드마이너",
    description: "쿼드마이너 보안 솔루션 프로젝트",
  },
  andar: {
    title: "안다르",
    description: "안다르 쇼핑몰 리뉴얼 프로젝트",
  },
  ohora: {
    title: "오호라",
    description: "오호라 프로젝트",
  },
  "francis-parker": {
    title: "프랜시스파커",
    description: "프랜시스파커 홈페이지 프로젝트",
  },
};

export async function generateMetadata({ 
    params 
  }: { 
    params: Promise<{ id: string }>;
  }): Promise<Metadata> {
    const { id } = await params;
    const project = projectMetadata[id as keyof typeof projectMetadata];

    return {
      title: project?.title
      ? `${project.title} | 프로젝트`
      : "프로젝트",
      description: project?.description,
    };
}

export default async function ProjectPage({params}: {
  params: Promise<{ id: string }>;
}) {
  
  const { id } = await params;

  const Component = pages[id as keyof typeof pages];

  if (!Component) return <div>존재하지 않는 프로젝트입니다.</div>;

  return <Component />;

}