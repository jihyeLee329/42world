import Jins from "../components/Jins";
import Andar from "../components/Andar";
import FrancisParker from "../components/Francis-parker";
import Ohora from "../components/Ohora";
import Quadminers from "../components/Quadminers";

const pages = {
  jins: Jins,
  quadminers: Quadminers,
  andar: Andar,
  ohora: Ohora,
  "francis-parker": FrancisParker,
};

export default async function ProjectPage({params}: {
  params: Promise<{ id: string }>;
}) {
  
  
  const { id } = await params;

  const Component = pages[id as keyof typeof pages];

  if (!Component) return <div>존재하지 않는 프로젝트입니다.</div>;

  return <Component />;

}