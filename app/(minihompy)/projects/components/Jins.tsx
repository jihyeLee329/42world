import Image from 'next/image';

export default function Jins() {
  return (
    <div className="relative text-left">
      <p className="px-3 py-2 text-lg font-cyworld text-[#6e7175] bg-[#edf0f2]">2025.07 ~ 2026.04</p>
      <div className="px-10 pb-10 flex flex-col items-start justify-center bg-white gap-10 pt-10">
        <div className="w-full inline-block bg-white p-3 pb-10 border border-gray-200 rounded-sm shadow-md">
          <Image
            src="/images/jins/jins.png"
            alt="logo"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      <div>
        <h2 className='text-xl font-semibold font-cyworld text-[#15b1cb]'>📝 PROJECT 소개</h2>
        <p>
          JINS Holdings라는 안경 브랜드 기업의 비전과 브랜드 아이덴티티를 소개하는 기업 브랜딩 웹사이트입니다.<br/>
          기업 소개를 비롯해 CEO 메시지, 사업 소개, 투자 정보, 뉴스, 채용 등 다양한 콘텐츠를 제공하며, 방문자가 기업의 
          비전과 브랜드 가치, 사업 방향을 한눈에 이해할 수 있도록 구성된 사이트입니다.
        </p>
      </div>
      <div>
        <p>🗓️ 프로젝트 기간 : 2025.07 ~ 2026.04</p>
        <p>🗓️ 팀원 구성 :  디자이너, 기획자, 백엔드 개발자, 프론트엔트 개발자</p>
        <p>👨‍💻 프로젝트 참여율 :  80% (초반 퍼블리싱 작업은 3명과 나눠 하였으나 유지보수·고도화를 혼자 진행)</p>
        <p>🔗 사이트 : <a target='_blank' href="https://jinsholdings.com/jp/ja">https://jinsholdings.com/jp/ja</a></p>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>⚙️ 스킬 및 사용툴</h2>
        <ul className='!list-disc pl-5'>
        <li>Frontend: React.js, Next.js, TypeScript, JavaScript, Tailwind Css, Zustand, Tanstack-query, Html, Css</li>
        <li>개발 도구:  Visual Studio Code, Figma, Github Desktop, Cloudfare, Strapi</li>
        </ul>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>📍 주요 기능 및 역할</h2>
        <ul className='!list-disc pl-5'>
          <li>기획 초기 단계부터 참여하여 구축, 운영, 유지보수 및 고도화까지 전 과정 담당</li>
          <li>모바일·태블릿·PC 환경을 고려한 반응형 웹 구현</li>
          <li>재사용 가능한 공통 컴포넌트 설계 및 모듈화, 확장성을 고려한 커스텀 구조 설계</li>
          <li>디자이너 요구사항에 맞는 인터랙션 구현 및 공통 애니메이션 컴포넌트 개발</li>
          <li>주 2회 기획자·백엔드와 협업하며 요구사항 구체화, 이슈 공유 및 트러블슈팅 진행</li>
          <li>프로젝트 공수 관리 및 이슈 문서화를 통해 작업 현황 공유와 일정 조율</li>
          <li>Strapi CMS 기반 콘텐츠 화면 구현 및 다국어 지원 구조 개발</li>
        </ul>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>커스텀 인터랙션들</h2>
        <p className='pb-4'>본 프로젝트에서는 Framer Motion을 활용하는데 원하는 인터랙션 예제를 찾기 어려웠고, 다른 애니메이션 라이브러리 역시 디자이너의 의도를 충족하지 못했습니다.<br/>
        따라서 AI를 활용해 원하는 인터랙션을 직접 구현한 뒤, 이를 공통 컴포넌트화하여 여러 페이지에서 동일한 애니메이션을 재사용할 수 있도록 설계했습니다.</p>
        <video
          src="/images/jins/jins_video_1.mp4"
          controls
          className="w-full rounded-lg"
        />
        <video
          src="/images/jins/jins_video_2.mp4"
          controls
          className="w-full rounded-lg"
        />
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>메인 페이지</h2>
        <Image
          src="/images/jins/jins_img_1.png"
          alt="logo"
          width={1200}
          height={800}
          className="w-full h-auto"
        />
      </div>
      </div>
    </div>
  )
}