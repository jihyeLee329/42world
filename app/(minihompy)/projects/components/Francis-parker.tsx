import Image from "next/image";

export default function FrancisParker() {
  return (
    <div className="relative text-left">
      <p className="px-3 py-2 text-lg font-cyworld text-[#6e7175] bg-[#edf0f2]">2020.07 ~ 2020.12</p>
      <div className="px-10 pb-10 flex flex-col items-start justify-center bg-white gap-10 pt-10">
        <div className="w-full inline-block bg-white p-3 pb-10 border border-gray-200 rounded-sm shadow-md">
          <Image
            src="/images/francisparker/francis.png"
            alt="logo"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
        <div>
          <h2 className='text-xl font-semibold font-cyworld text-[#15b1cb]'>📝 PROJECT 소개</h2>
          <p>
            프랜시스파커는 유아 및 초등학생을 대상으로 영어 몰입 교육을 제공하는 교육 브랜드입니다.<br/>
            기업 및 교육 철학을 소개하고, 교육 프로그램, 캠퍼스 안내, 뉴스, 채용 등 다양한 정보를 제공하여 학부모와 예비 교육생이 브랜드와 교육 과정을 쉽게 이해할 수 있도록 구성된 웹사이트입니다.
          </p>
        </div>
        <div>
          <p>🗓️ 프로젝트 기간 : 2020.07 ~ 2020.12</p>
          <p>🗓️ 팀원 구성 :  디자이너, 퍼블리셔</p>
          <p>👨‍💻 프로젝트 참여율 :  100%</p>
          <p>🔗 본원 사이트: <a target='_blank' href="https://francisparker.kr/head/main">https://francisparker.kr/head/main</a></p>
          <p>🔗 분원 사이트 : <a target='_blank' href="https://dc.francisparker.kr/branch/main">https://dc.francisparker.kr/branch/main</a></p>
          <p>🔗 웹앱 : <a target='_blank' href="https://newapp.francisparker.kr/login">https://newapp.francisparker.kr/login</a></p>
        </div>
        <div>
          <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>📍 주요 기능 및 역할</h2>
          <ul className='!list-disc pl-5'>
            <li>프로젝트 구축부터 참여, 유지보수, 고도화 </li>
            <li>Kakao Map API 연동</li>
            <li>Ajax를 활용한 API 연동 및 동적 기능 구현</li>
            <li>모바일·PC 환경을 고려한 반응형 웹, 크로스브라우징 구현</li>
            <li>사용자 권한(학부모·교사·원장)에 따라 메뉴 및 화면을 동적으로 제공하는 권한 기반 UI 구현</li>
          </ul>
        </div>
        <div>
          <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>하이브리드 앱</h2>
          <video
            src="/images/francisparker/francis_video_1.mp4"
            controls
            className="w-[300px] rounded-lg m-auto"
          />
          <Image
            src="/images/francisparker/francis_app_1.png"
            alt="img1"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
          <Image
            src="/images/francisparker/francis_app_2.png"
            alt="img2"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
        <div>
          <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>본사</h2>
          <Image
          src="/images/francisparker/francis_head_1.png"
          alt="francis_head_1"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
          <Image
          src="/images/francisparker/francis_head_2.png"
          alt="francis_head_2"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
          <Image
          src="/images/francisparker/francis_head_3.png"
          alt="francis_head_3"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
          <Image
          src="/images/francisparker/francis_head_4.png"
          alt="francis_head_4"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
        </div>
        <div>
          <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>분원</h2>
          <Image
          src="/images/francisparker/francis_main_1.png"
          alt="francis_main_1"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
          <Image
          src="/images/francisparker/francis_main_2.png"
          alt="francis_main_2"
          width={1200}
          height={800}
          className="w-full h-auto"
          />

          <Image
          src="/images/francisparker/francis_main_3.png"
          alt="francis_main_3"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  
  )
}