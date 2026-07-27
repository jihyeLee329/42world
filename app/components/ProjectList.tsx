// components/ProjectListView.js
const projects = [
  { id: 1, title: '싸이월드 클론', desc: 'Next.js App Router로 만든 미니홈피', date: '2026.05' },
  { id: 2, title: '방명록 API', desc: 'Node + Prisma 방명록 백엔드', date: '2026.03' },
  { id: 3, title: '개인 블로그', desc: 'MDX 기반 정적 블로그', date: '2026.01' },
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
            className="cursor-pointer rounded-xl bg-[#F5FBF9] p-3 transition hover:bg-[#E8F6F2]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#4A3B47]">{p.title}</span>
              <span className="text-[10px] text-[#8FB9AF]">{p.date}</span>
            </div>
            <p className="mt-1 text-xs text-[#8B7B87]">{p.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}