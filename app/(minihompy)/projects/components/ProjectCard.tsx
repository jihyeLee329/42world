import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  id: string;
  title: string;
  desc: string;
  period: string;
  thumbnail: string;
  tags: string[];
}

export default function ProjectCard({
  id,
  title,
  desc,
  period,
  thumbnail,
  tags,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${id}`} className="h-full">
      <article className="group overflow-hidden rounded-lg border border-[#ddd] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md flex h-full flex-col">
        {/* 썸네일 */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#f5f5f5] border-b-1 border-b-[#ddd]">
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        </div>

        {/* 내용 */}
        <div className="p-4">
          <h3 className="font-bold text-[#333]">{title}</h3>

          <p className="mt-1 text-sm text-[#666] line-clamp-2">
            {desc}
          </p>

          <p className="mt-3 text-xs text-[#999]">
            {period}
          </p>

          <div className="mt-3 flex flex-wrap gap-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#eef6ff] px-2 py-1 text-[11px] text-[#4c7ab7]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}