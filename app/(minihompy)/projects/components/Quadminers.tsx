import Image from "next/image";

export default function Quadminers() {
  return (
    <div className="relative text-left">
      <p className="px-3 py-2 text-lg font-cyworld text-[#6e7175] bg-[#edf0f2]">2023.06 ~ 2026.06</p>
      <div className="px-10 pb-10 flex flex-col bg-white gap-10 pt-10">
        <div className="w-full inline-block bg-white p-3 pb-10 border border-gray-200 rounded-sm shadow-md">
          <Image
            src="/images/quadminers/quadminers.png"
            alt="logo"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      <div>
        <h2 className='text-xl font-semibold font-cyworld text-[#15b1cb]'>📝 PROJECT 소개</h2>
        <p>
          네트워크 보안 솔루션을 개발하는 사이버 보안 기업입니다. 네트워크 트래픽을 실시간으로 수집·분석하여 이상 행위를 탐지하고, 기업의 보안 위협을 대응하는 솔루션을 제공합니다.<br/>
          쿼드마이너에서는 총 세가지 프로젝트를 담당하였습니다. Snort Rule을 정제하는 사내용 웹 솔루션, 본 회사 핵심 프로젝트인 네트워크 탐지 솔루션, 기업 브랜드 홈페이지
        </p>
      </div>
      <div>
        <p>🗓️ 프로젝트 기간 : 2023.06 ~ 2026.06</p>
        <p>🗓️ 팀원 구성 :  기획자, 백엔드 개발자, 프론트엔트 개발자, 엔진 개발자, 엔지니어</p>
        <p>👨‍💻 프로젝트 참여율 :  50% (프론트 팀장님과 협업 진행)</p>
        <p>🔗 사이트 : <a target='_blank' href="https://quadminers.com/">https://quadminers.com/</a></p>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>⚙️ 스킬 및 사용툴</h2>
        <ul className='!list-disc pl-5'>
        <li>Frontend: React.js, JavaScript, Tailwind Css, Tanstack-query, Html, Css, Bootstrap, Jqeury</li>
        <li>개발 도구:  Visual Studio Code, Figma, Jira, Confluence, Source Tree, Notion</li>
        </ul>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>📍 주요 기능 및 역할</h2>
        <ul className='!list-disc pl-5'>
          <li>구축부터 운영, 유지보수 및 신규 기능 개발까지 전 과정 담당</li>
          <li>모바일·PC 환경을 고려한 반응형 웹, 크로스브라우징 구현</li>
          <li>Bootstrap / Jquery 로 된 코드 Tailwind css & React.js 로 마이그레이션</li>
          <li>백엔드와 API 명세를 협의하며 응답 구조 및 네이밍 설계 참여</li>
          <li>레퍼런스 리서치를 통해 UI/UX를 제안하고 서비스에 맞게 화면 설계 후, 피드백 통해 고도화</li>
          <li>중복된 코드 공통 컴포넌트화로 재사용성 & 유지보수 향상</li>
          <li>개발 가이드 문서 작성 및 프로젝트 문서화</li>
          <li>실시간 분석 데이터를 시각화하는 차트 UI 구현</li>
        </ul>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>네트워크 블랙박스 (실시간 탐지 솔루션)</h2>
        <Image
          src="/images/quadminers/quadminers_img_1.jpg"
          alt="img1"
          width={1200}
          height={800}
          className="w-full h-auto"
        />
        <a href="https://m.etnews.com/20210406000130?obj=Tzo4OiJzdGRDbGFzcyI6Mjp7czo3OiJyZWZlcmVyIjtOO3M6NzoiZm9yd2FyZCI7czoxMzoid2ViIHRvIG1vYmlsZSI7fQ%3D%3D" className="text-[#888] text-xs break-all">(출처: https://m.etnews.com/20210406000130?obj=Tzo4OiJzdGRDbGFzcyI6Mjp7czo3OiJyZWZlcmVyIjtOO3M6NzoiZm9yd2FyZCI7czoxMzoid2ViIHRvIG1vYmlsZSI7fQ%3D%3D)</a>
        <Image
          src="/images/quadminers/quadminers_img_2.png"
          alt="img1"
          width={1200}
          height={800}
          className="w-full h-auto mt-5"
        />
        <a href="https://www.epnc.co.kr/news/articleView.html?idxno=324360" className="text-[#888] text-xs break-all">(출처: https://www.epnc.co.kr/news/articleView.html?idxno=324360)</a>
        <br/>
        <div className="mt-5 aspect-video w-full rounded-lg overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/Mys3Vm4OejY"
            title="YouTube video player"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>Snort Rule 정제 사내 프로젝트 </h2>
        <div>
          <Image
            src="/images/quadminers/quadminers_img_3.png"
            alt="img3"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
          <Image
          src="/images/quadminers/quadminers_img_4.png"
          alt="img4"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
        </div>
      </div>
      </div>
    </div>
  )
}