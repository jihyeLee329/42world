import Menu from "../components/Menu";
import LeftPanel from "../components/LeftPanel";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "42월드",
    template: "%s | 42월드",
  },
  description: "싸이월드를 모티브로 한 포트폴리오 페이지입니다.",
};

export default function MinihompyLayout({children}: {children: React.ReactNode}) {
  return(
    <div className="max-w-[1400px] w-[85vw] h-[90vh] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white shadow-lg rounded-xl overflow-hidden border-2 border border-[#0054e1] bg-[#f8f8f8] [background-image:linear-gradient(#e9e9e9_1px,transparent_1px),linear-gradient(90deg,#e9e9e9_1px,transparent_1px)]
[background-size:12px_12px] flex flex-col">
      <div className="relative flex justify-between px-4 py-2 items-center bg-gradient-to-b from-[#0054e1] to-[#056afe] shrink-0">
        <p className="text-white !font-cyworld">
          이지혜의 포트폴리오 미니홈피 - ⭐️
        </p>
        <span className="flex items-center justify-center w-[30px] h-[30px] border border-1 border-white rounded-[3px] bg-gradient-to-br from-[#cf8568] to-[#cd3421]"><Image src="/images/ico_x.png" alt="close_btn" width={15} height={15} /></span>
      </div>
      <div className="flex-1 flex p-6">
      {/* 왼쪽: 프로필/프로젝트 영역 */}
        <aside className="shrink-0 relative basis-[35%] max-w-[330px] p-6 pr-1 rounded-md bg-[#b4d0db]">
          <div className="rounded-lg border border-dashed border-white border-r-0 p-2 h-full">
            <div className="relative p-5 border border-1 border-[#ddd] rounded-lg bg-[#f8f8f8] shadow-lg h-full">
              <LeftPanel />
            </div>
          </div>
        </aside>
        <div className="flex-1 flex basis-[65%] relative pr-9">
          {/* 가운데: 메뉴별 콘텐츠 */}
          <main className="relative flex flex-col flex-1 p-6 pl-0 rounded-md bg-[#b4d0db]">
            <div className="rounded-lg border border-dashed border-white border-l-0 p-2 flex-1 min-h-0 flex flex-col">
              <div className="text-[#333] p-2 pt-4 rounded-lg bg-[#f0f0f0] flex-1 min-h-0 flex flex-col">
                <div className="flex items-center justify-between shrink-0">
                  <span>+:+:+:+:★ⓗⓐⓥⓔ ⓐ ⓝⓘⓒⓔ ⓓⓐⓨ★+:+:+:+:</span>
                  <a
                    className="text-xs text-[#888]"
                    href="https://app.notion.com/p/3a936d495af2804a8b00f1079b73f30f?source=copy_link"
                    >https://app.notion.com/p/3a936d495af2804a8b00f1079b73f30f?source=copy_link
                  </a>
                </div>
              
              <div className="relative border border-1 border-[#ddd] rounded-lg bg-[#f8f8f8] shadow-lg flex-1 min-h-0 max-h-[calc(90vh-240px)] overflow-y-auto">
                {children}
              </div>
              </div>
            </div>
          </main>
          <div className="absolute top-[100px] right-[8px] w-[70px] z-1">
            {/* 오른쪽: 메뉴, 항상 고정 */}
            <Menu />
          </div>
        </div>
      </div>
    </div>
  )
}