import Image from "next/image";

const profileData = {
  nickname: "이쟈",
  name: "이지혜",
  intro: "사용자 경험을 고민하는 프론트엔드 개발자 🌱",
  birthday: "1994.03.29",
  blood: "O형",
  mbti: "ENFP",
  hobby: ["여행", "페스티벌", "고양이", "게임", "노래"],
  today: 3,
  total: 29,
  message: `웹 퍼블리셔로 시작해 프론트엔드 개발자로 성장해온 개발자입니다. 퍼블리셔 시절 다양한 이커머스와 SI 프로젝트를 수행하며 UI 구현 역량을 쌓았고, 이후 프론트엔드 개발자로 전환하여 신규 기능 개발, 서비스 고도화, 성능 개선 등 다양한 실무를 경험했습니다.\n
React, JavaScript, TanStack Query를 주로 활용해 B2B 솔루션과 이커머스 프로젝트를 진행하며 프로젝트 구조 설계, 공통 컴포넌트 개발, 데이터 캐싱, 성능 최적화를 담당했습니다. 공통 컴포넌트를 구축해 중복 코드를 15% 줄였고, 불필요한 리렌더링을 3회에서 1회 호출로 개선해 렌더링 속도 0.2s 정도 줄였습니다. 레거시 코드를 함수형 컴포넌트로 전환하는 작업이나 jQuery 코드를 React 컴포넌트 기반으로 마이그레이션 하는 작업도 주도적으로 진행했습니다. 기획 단계부터 참여해 요구사항을 구체화하고 사용자 경험을 고려한 화면을 설계하며, 기능 구현을 넘어 서비스 완성도를 높이는 데 집중했습니다.\n
개발은 혼자 잘하는 것보다 함께 더 좋은 결과를 만드는 과정이라고 생각합니다. 기획자, 디자이너, 백엔드 개발자와 적극적으로 소통하며 프로젝트를 진행해왔고, 개발 가이드 문서를 작성하고 공통 구조를 정리해 팀 전체의 협업 효율을 높이는 데도 기여했습니다. 이 과정에서 새로운 환경에 빠르게 적응하고 사교적이고 활발한 성격으로 다양한 직군과 유연하게 조율하는 역량을 키울 수 있었습니다.\n
한편, 맡은 일을 완성도 높게 구현하려는 성향 때문에 초기에는 세부적인 부분까지 혼자 해결하려다 일정 관리에 어려움을 겪은 적이 있습니다. 이 경험을 계기로 업무 우선순위를 명확히 정하고 필요한 부분은 팀원들과 적극적으로 논의하는 방식을 익혔습니다. 지금은 작업을 시작하기 전에 계획을 세우고, 중간 결과물을 빠르게 공유하며, 품질과 일정 사이의 균형을 맞추려 노력하고 있습니다.\n
앞으로도 사용자 입장에서 더 편리한 서비스를 고민하고, 성능과 유지보수성을 함께 고려하는 프론트엔드 개발자로 성장하고 싶습니다. 새로운 기술을 꾸준히 학습하며, 팀과 함께 더 나은 서비스를 만들어가는 개발자가 되겠습니다.`,
  phone: "010-9461-9006",
  email: "dg6086@naver.com"
};

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "프로필",
  description: "자기소개",
};


export default function ProfilePage() {
  return (
    <main className="bg-[#f5f5f5] p-6">
      <section className="max-w-[800px] mx-auto bg-white rounded-xl p-6">
        <div className="flex items-center gap-5">
          <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden border-[#ddd] border-1">
            <Image src="/images/ProfileView.jpg" alt="profile" fill className="object-cover" />
          </div>

          <div>
            <h1 className="text-xl font-bold">{profileData.name}</h1>
            <p className="text-sm text-gray-500 mt-1">{profileData.intro}</p>
            <div className="flex gap-3 mt-3 text-xs text-gray-400">
              <span>TODAY {profileData.today}</span>
              <span>TOTAL {profileData.total}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t pt-5 border-[#ddd]">
          <h2 className="font-bold mb-3 text-[#15b1cb]">PROFILE</h2>
          <ul className="text-sm space-y-2">
            <li>🎂 생일 : {profileData.birthday}</li>
            <li>🩸 혈액형 : {profileData.blood}</li>
            <li>🧩 MBTI : {profileData.mbti}</li>
            <li>📭 e-mail: {profileData.email}</li>
            <li>📞 phone : {profileData.phone}</li>
          </ul>
        </div>

        <div className="mt-6 border-t pt-5 border-[#ddd]">
          <h2 className="font-bold mb-3 text-[#15b1cb]">CERTIFICATE</h2>
          <ul className="text-sm space-y-2">
            <li className="flex gap-4 justify-start">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <strong className="text-[17px]">정보처리기사</strong>
                  <span className="text-gray-500 text-sm">한국산업인력공단</span>
                  <span>(2024.12)</span>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <strong className="text-[17px]">웹디자인기능사</strong>
                  <span className="text-gray-500 text-sm">한국산업인력공단</span>
                  <span>(2019.12)</span>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <strong className="text-[17px]">컴퓨터그래픽스운용기능사</strong>
                  <span className="text-gray-500 text-sm">한국산업인력공단</span>
                  <span>(2019.12)</span>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <strong className="text-[17px]">컴퓨터활용능력 2급</strong>
                  <span className="text-gray-500 text-sm">대한상공회의소</span>
                  <span>(2019.02)</span>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div className="mt-6 border-t pt-5 border-[#ddd]">
          <h2 className="font-bold mb-3 text-[#15b1cb]">TRAINING</h2>
          <ul className="text-sm space-y-4">
            <li className="flex gap-4">
              <p className="w-[160px]">2021-11-22 ~ 2022-03-18</p>
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-3">
                  <strong className="text-[17px]">스타트업 프론트엔드 개발 과정</strong>
                  <span className="text-gray-500 text-sm">패스트캠퍼스</span>
                </div>
                <p className="text-sm text-gray-500">
                  프론트엔드 개발자로 성장하기 위한 기본 역량을 습득하였습니다.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <p className="w-[160px]">2021-11-23 ~ 2021-12-21</p>
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-3">
                  <strong className="text-[17px]">웹개발 직무부트캠프</strong>
                  <span className="text-gray-500 text-sm">코멘토</span>
                </div>
                <p className="text-sm text-gray-500">
                  스타트업 프론트엔드 개발자로 실무 체험하기
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <p className="w-[160px]">2019-07-09 ~ 2019-12-09</p>
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-3">
                  <strong className="text-[17px]">스마트기기 UI/UX 웹디자인(웹퍼블리셔)</strong>
                  <span className="text-gray-500 text-sm">이젠아카데미 컴퓨터 학원</span>
                </div>
                <p className="text-sm text-gray-500">
                  스마트기기 UI/UX 웹디자인 과정을 배우면서 포토샵, 일러스트 및 html, css, javascript, jquery 기술을 습득하였습니다.
                </p>
              </div>
            </li>

          </ul>
        </div>

        <div className="mt-6 border-t pt-5 border-[#ddd]">
          <h2 className="font-bold mb-3 text-[#15b1cb]">INTEREST</h2>
          <div className="flex flex-wrap gap-2">
            {profileData.hobby.map((item) => (
              <span key={item} className="px-3 py-1 rounded-full bg-[#eaf6ff] text-[#129fce] text-sm">
                #{item}
              </span>
            ))}
          </div>
        </div>


        <div className="mt-6 bg-[#fafafa] rounded-lg p-5">
          <h2 className="font-bold mb-3">INTRODUCE</h2>
          <p className="text-sm text-gray-700 leading-7 whitespace-pre-line">
            {profileData.message}
          </p>
        </div>

      </section>
    </main>
  );
}