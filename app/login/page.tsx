'use client'

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginComponent() {
  const [noti, setNoti] = useState<boolean>(false);
  const [nickname, setNickname] = useState<string>("");
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const trimmed = nickname.trim();
    if (!trimmed) return;
    if(trimmed.length > 5) return;
      
    localStorage.setItem('username', trimmed);

    document.cookie = `username=${encodeURIComponent(trimmed)}; path=/; max-age=${60 * 60 * 24 * 7}`;

    router.push('/');
  };


  return (
    <div className="rounded-full w-[500px] h-[500px] p-15 bg-white fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col justify-around gap-2">
      <div>
        <Image src="/images/logo_cyworld.svg" alt="logo" width={200} height={200} className="mx-auto"/>
        <p className="text-[#129fce] text-center font-semibold !font-cyworld mt-4">안녕 만나서 반ㄱr워!</p>
      </div>
      <div className="relative">
        {noti && <span className="absolute -top-[25px] pb-2 pl-3 font-cyworld text-sm text-[#888]">* 5글자 이하로 입력해주세요! </span>}
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="닉네임을 입력해주세요" className="w-full h-12 rounded-full border-1 border-[#f1f1f1] focus:outline-[#313131] px-4 text-[#313131] font-cyworld" value={nickname} onChange={(e) => {
            setNickname(e.target.value)
            return e.target.value.length > 5 ? setNoti(true) : setNoti(false);
          }
          }/>
          <button className="w-full h-12 rounded-full bg-[#313131] text-white mt-4 !font-cyworld cursor-pointer" type="submit">로그인</button>
        </form>
      </div>
    </div>
  )
}