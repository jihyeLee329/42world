'use client'
import Image from "next/image"
import { useState } from "react";

const guestbook = [{
  nickname: '지혜',
  createdAt: '2026-07-01 10:00',
  id: 1,
  content: '우와 싸이월드다~~~~ ',
  image: '/images/ico_home.png'
}, 
{
  nickname: '호야',
  createdAt: '2026-07-01 16:00',
  id: 2,
  content: '싸이월도 복구 안 하나',
  image: '/images/ico_home.png'
},
{
  nickname: '행복이',
  createdAt: '2026-07-03 12:00',
  id: 1,
  content: '백업해야돼!! ',
  image: '/images/ico_home.png'
}]

interface Guestbook {
  id: number;
  nickname: string;
  content: string;
  createdAt: string;
  image?: string;
}
export default function Guestbook() {
  const [content, setContent] = useState("");
    const [guestbookList, setGuestbookList] = useState<Guestbook[]>(guestbook);
    
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault();
      if (!content.trim()) return;
  
      const newGuestbook: Guestbook = {
        id: Date.now(),
        nickname: localStorage.getItem("username") || "익명",
        content: content.trim(),
        createdAt: new Date().toLocaleString("ko-KR", {year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"})
      };
      setGuestbookList((prev) => [newGuestbook, ...prev]);
      setContent('');
    }
  
  
    return <div className="p-6">
      <form onSubmit={handleSubmit} className="bg-[#f0f0f0] mb-12 p-4 pb-1 border-t-1 border-b-1 border-[#d5d5d5]">
        <div className="flex items-center justify-between gap-2">
          <Image src={'/images/ico_home.png'} alt="profile" width={150} height={150} className="rounded-md w-[150px] h-[150px] object-fit" />
          <textarea className="w-full min-h-[135px] flex-1 bg-white border-1 border-[#d5d5d5] p-2" value={content}
      onChange={(e) => setContent(e.target.value)}
      placeholder="방명록을 남겨주세요."
      rows={4}></textarea>
        </div>
        <div className="text-right">
          <button type="submit" className="px-2 py-1 bg-white text-[12px] border-1 border-[#d5d5d5] rounded-sm cursor-pointer">확인</button>
        </div>
      </form>
      <ul className="space-y-8">
        {guestbookList.map((item) => (
          <li key={item.nickname + item.id}>
            <article className="rounded-lg">
              <header className="bg-[#f0f0f0] border-t-1 border-[#d5d5d5] px-4 py-2 flex items-center justify-between">
                <strong>{item.nickname} <span className="inline-block pl-1"><Image width={15} height={15} src="/images/ico_home.png" alt="icon_home" /></span></strong>
                <time dateTime={item.createdAt} className="text-xs text-gray-500">
                  ({item.createdAt})
                </time>
              </header>
              <div className="flex gap-6 px-4 py-6 ">
                <Image src={item.image || '/images/ico_home.png'} alt="profile" width={150} height={150} className="rounded-md w-[150px] h-[150px] object-fit" />
                <p className="flex-1 whitespace-pre-wrap">
                  {item.content}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
}