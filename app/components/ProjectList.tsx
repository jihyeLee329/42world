import Link from "next/link";

// components/ProjectListView.js
export const projects = [
  { id: 'jins', title: '진즈 홀딩스', desc: '안경 브랜드 기업 브랜딩 웹사이트 ', date: '2025.07 ~2026.04' },
  { id: 'quadminers', title: '쿼드마이너', desc: '네트워크 보안 솔루션을 개발하는 사이버 보안 기업', date: '2023.06 ~ 2025.06' },
  { id: 'andar', title: '안다르', desc: ' 애슬레저 의류를 중심 이커머스', date: '2021.03 ~ 2021.09' },
  { id: 'ohora', title: '오호라', desc: ' 네일 중심 이커머스', date: '2021.06 ~ 2021.09' },
  { id: 'prancis-parker', title: '프랜시스파커', desc: ' 영어 몰입 교육을 제공하는 교육 브랜드', date: '2020.07 ~ 2020.12' },
];

export default function ProjectList() {
  return (
    <div className="rounded-2xl border-2 border-dashed border-[#A8DAD0] bg-white/70 p-4 shadow-sm">
      <h2
        className="mb-3 text-lg font-bold text-[#4A3B47]"
        style={{ fontFamily: "'Gaegu', sans-serif" }}
      >
        프로젝트 리스트 📔
      </h2>

      <ul className="flex flex-col gap-2">
        {projects.map((p) => (
          <li
            key={p.id}
            className="cursor-pointer rounded-xl bg-[#F5FBF9] transition hover:bg-[#E8F6F2]"
          >
            <Link href={`/projects/${p.id}`} className="block p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#4A3B47]">{p.title}</span>
                <span className="text-[10px] text-[#8FB9AF]">{p.date}</span>
              </div>
              <p className="mt-1 text-xs text-[#8B7B87]">{p.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}