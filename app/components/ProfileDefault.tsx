
import Image from 'next/image';
import { projects } from "../(minihompy)/projects/data";

export default function ProfileDefault() {

  return (
    <div className="h-full flex flex-col">
      <div className="text-xs font-cyworld mb-2">
        <span className="text-[#15b1cb]">TODAY</span> 
        <span className="text-[#333]">&nbsp;4번째 방문</span>
      </div>
      <div className='flex flex-col justify-between flex-1'>
        {/* 프로필 부분  */}
        <div>
          <div className="relative w-full aspect-square max-h-[250px]">
            <Image
              src="/images/profile_img.jpg"
              alt="profile"
              fill
              className="object-cover rounded-lg"
            />
          </div>
          
          <div className="mt-4 flex justify-between items-center border border-1 border-[#ddd] rounded-sm p-2 font-cyworld">
            <span className='text-[#15b1cb]'>TODAY IS...</span>
            <select className="text-xs !text-[#333]">
              <option value="happy">🌈 해피</option>
              <option value="gloomy">🌧️ 우울</option>
              <option value="love">🧡 사랑</option>
              <option value="hurt">🩹 상처</option>
              <option value="sad">💧 슬픔</option>
              <option value="">💭 ....</option>
              <option value="annoyance">👿 짜증</option>
            </select>
          </div>
          <p className="font-gangwon p-4 text-md text-[#4A3B47] text-center">
            &quot;나 좋아하지마 &ldquo;<br />
            &quot;그게 뭔데&ldquo;<br />
            &quot;나 좋아하지 말라고&ldquo;<br />
            &quot;그거 어떻게 하는건데&ldquo;<br />
            &quot;...&ldquo;
          </p>
        </div>
        {/* 파도타기 부분 */}
        <div className="relative text-[#333] font-cyworld">
          <span className='relative text-[10px] bg-white px-2 py-1 border border-1 border-[#ddd] rounded-t-md border-b-0'>파도타기</span>
          <select
            name="url"
            className="text-xs text-[#333] p-2 border border-1 border-[#ddd] rounded-md w-full rounded-tl-none bg-white -mt-[2px]"
            // onchange="window.open(value,'_blank')"
          > 
            <option value="">★ 프로젝트 바로가기</option>
            {projects.map(project => (
              <option key={project.id} value={project.id}>{project.title}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

// function Stat({ label, value }) {
//   return (
//     <div className="flex flex-col items-center">
//       <span className="font-bold">{value}</span>
//       <span className="text-[#B98EA7]">{label}</span>
//     </div>
//   );
// }




{/* 미니 스탯 */}
      // <div className="mt-4 grid w-full grid-cols-3 gap-2 rounded-xl bg-[#FFF3F6] py-3 text-xs text-[#4A3B47]">
      //   <Stat label="방문자" value="128" />
      //   <Stat label="일촌" value="24" />
      //   <Stat label="파도" value="7" />
      // </div>

      // <button className="mt-4 w-full rounded-full bg-[#FFB6C9] py-2 text-sm font-bold text-white transition hover:bg-[#FF9FB8]">
      //   일촌평 남기기
      // </button>