import Image from "next/image";

export default function Andar() {
  return (
    <div className="relative text-left">
      <p className="px-3 py-2 text-lg font-cyworld text-[#6e7175] bg-[#edf0f2]">2021.03 ~ 2021.09</p>
      <div className="px-10 pb-10 flex flex-col items-start justify-center bg-white gap-10 pt-10">
        <div className="w-full inline-block bg-white p-3 pb-10 border border-gray-200 rounded-sm shadow-md">
          <Image
            src="/images/andar/andar.png"
            alt="logo"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      <div>
        <h2 className='text-xl font-semibold font-cyworld text-[#15b1cb]'>📝 PROJECT 소개</h2>
        <p>
          안다르는 애슬레저(운동복과 일상복을 결합한 스타일) 의류를 중심으로 다양한 라이프스타일 제품을 판매하는 이커머스 브랜드입니다. 본 프로젝트는 브랜드 쇼핑몰의 리뉴얼 및 운영을 위한 웹 프로젝트입니다.
        </p>
      </div>
      <div>
        <p>🗓️ 프로젝트 기간 : 2021.03 ~ 2021.09</p>
        <p>🗓️ 팀원 구성 :  디자이너, 퍼블리셔 </p>
        <p>👨‍💻 프로젝트 참여율 :  100%</p>
        <p>🔗 사이트 PC : <a target='_blank' href="https://www.andar.co.kr/">https://www.andar.co.kr/</a></p>
        <p>🔗 사이트 MO : <a target='_blank' href="https://m.andar.co.kr/">https://m.andar.co.kr/</a></p>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>📍 주요 기능 및 역할</h2>
        <ul className='!list-disc pl-5'>
          <li>PC·모바일 쇼핑몰 전체 리뉴얼 (메인, 상품목록, 상품상세, 장바구니, 결제, 마이페이지 등)</li>
          <li>Ajax를 활용한 API 연동 및 동적 기능 구현</li>
          <li>크로스 브라우징 대응 및 서비스 유지보수</li>
          <li>페이지 최적화를 통해 평균 로딩 속도 약 0.5초 개선</li>
        </ul>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>메인 페이지</h2>
        <Image
          src="/images/andar/andar_img_1.png"
          alt="img1"
          width={1200}
          height={800}
          className="w-full h-auto"
        />
        <div className="flex justify-center">
          <Image
          src="/images/andar/andar_img_4.png"
          alt="img2"
          width={300}
          height={800}
          className="w-auto h-full"
          />
          <Image
            src="/images/andar/andar_img_5.png"
            alt="img3"
            width={300}
            height={800}
            className="w-auto h-full"
          />
        </div>
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>상품 상세 페이지</h2>
          <Image
          src="/images/andar/andar_img_7.png"
          alt="img5"
          width={1200}
          height={800}
          className="w-full h-auto"
          />
          <Image
          src="/images/andar/andar_img_6.png"
          alt="img4"
          width={1200}
          height={800}
          className="w-full h-auto"
        />
      </div>
      <div>
        <h2 className='text-l font-semibold font-cyworld text-[#15b1cb]'>그 외 페이지</h2>
          {/* <Image
          src="/images/andar/andar_img_8.png"
          alt="img6"
          width={1200}
          height={800}
          className="w-full h-auto"
          /> */}
          <div className="flex justify-center">
          <Image
          src="/images/andar/andar_img_2.png"
          alt="img7"
          width={300}
          height={800}
          className="w-auto h-full"
          />
          <Image
          src="/images/andar/andar_img_3.png"
          alt="img8"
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