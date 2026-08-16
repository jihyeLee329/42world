import Image from "next/image";

export default function Ohora() {
  return (
    <div className="relative text-left">
      <p className="px-3 py-2 text-lg font-cyworld text-[#6e7175] bg-[#edf0f2]">2021.06 ~ 2021.09</p>
      <div className="px-10 pb-10 flex flex-col items-start justify-center bg-white gap-10 pt-10">
        <div className="w-full inline-block bg-white p-3 pb-10 border border-gray-200 rounded-sm shadow-md">
          <Image
            src="/images/ohora/ohora.png"
            alt="logo"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      <div>
        <h2 className='text-xl font-semibold font-cyworld text-[#15b1cb]'>📝 PROJECT 소개</h2>
        <p>
          오호라는 젤네일, 네일케어 제품을 중심으로 뷰티 상품을 판매하는 이커머스 브랜드입니다. 본 프로젝트는 브랜드 쇼핑몰 구축 및 운영을 위한 웹 프로젝트입니다.
        </p>
      </div>
      <div>
        <p>🗓️ 프로젝트 기간 : 2021.06 ~ 2021.09</p>
        <p>🗓️ 팀원 구성 :  디자이너, 퍼블리셔 </p>
        <p>👨‍💻 프로젝트 참여율 :  50%</p>
        <p>🔗 사이트 PC : <a target='_blank' href="https://ohora.kr/">https://ohora.kr/</a></p>
        <p>🔗 사이트 MO : <a target='_blank' href="https://m.ohora.kr/">https://m.ohora.kr/</a></p>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>📍 주요 기능 및 역할</h2>
        <ul className='!list-disc pl-5'>
          <li>PC·모바일 쇼핑몰 전체 리뉴얼 (메인, 상품목록, 상품상세, 장바구니, 결제, 마이페이지 등)</li>
          <li>운영자가 배너 이미지, 노출 순서, 기간을 관리할 수 있는 배너 모듈 개발</li>
          <li>Ajax를 활용한 API 연동 및 동적 기능 구현</li>
          <li>크로스 브라우징 대응 및 서비스 유지보수</li>
          <li>페이지 최적화를 통해 평균 로딩 속도 약 0.3초 개선</li>
        </ul>
      </div>
      {/* <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>디자인 시안 (Figma)</h2>
        <Image
          src="/images/ohora/ohora_img_4.png"
          alt="img1"
          width={1200}
          height={800}
          className="w-full h-auto"
        />
      </div> */}
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>상품 상세 페이지</h2>
          <Image
          src="/images/ohora/ohora_img_1.png"
          alt="img2"
          width={1200}
          height={800}
          className="w-full h-auto"
        />
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>그 외 페이지</h2>
          <Image
          src="/images/ohora/ohora_img_2.png"
          alt="img3"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
          <div className="flex justify-center">
          <Image
          src="/images/ohora/ohora_img_3.png"
          alt="img4"
          width={300}
          height={800}
          className="w-auto h-full"
          />
          <Image
          src="/images/ohora/ohora_img_5.png"
          alt="img5"
          width={300}
          height={800}
          className="w-auto h-full"
          />
        </div>
      </div>
    </div>
  </div>
  )
}