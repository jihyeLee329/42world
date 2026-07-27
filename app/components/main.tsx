'use client'

import Image from "next/image"
import { useEffect, useState } from "react";

export default function MainPage() {
  // const [username, setUsername] = useState("");
  const [username, setUsername] = useState(() => {
  if (typeof window === "undefined") return "";

  return localStorage.getItem("username") ?? "";
});
  // const username = localStorage.getItem("username");
  const [inputText, setInputText] = useState<string>("");
  const [list, setList] = useState<{text: string; date: string}[]>([]);

  // useEffect(() => {
  //   const value = localStorage.getItem("username");

  //   if (value) {
  //     setUsername(value);
  //   }
  // }, []);

  function addList (){
    if(inputText.trim() === "") return;
    setList([{
      text: inputText,
      date: new Date().toLocaleString("ko-KR", {year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"})
    },...list]);
    setInputText("");
  }
  return(
    <div className="max-h-[calc(90vh-240px)] overflow-y-auto  flex flex-col items-center justify-start py-8 px-6 gap-5">
      <div className="flex w-full gap-5">
        <div className="flex-1">
          <h3 className="font-cyworld text-[#15b1cb] text-sm border-b-1 border-[#15b1cb]">Update News</h3>
          <ul className="py-2 text-xs">
            <li className="location"></li>
            <li className="now-weather"></li>
            <li>study JavaScript</li>
            <li>study React</li>
            <li>Complete the Nomad JavaScript Challenge</li>
          </ul>
        </div>
        <div className="flex-1">
          <h3 className="font-cyworld text-[#15b1cb] text-sm border-b-1 border-[#15b1cb]">BGM</h3>
          <div id="music" className="music">
            <div className="music-album-wrap">
              <audio id="music-box">
                <source id="musicSource" src="" />
                Yor browser does not support the audio format.
              </audio>
              <div>
                <img className="music-album" src="" alt="" />
              </div>
              <div>
                <h3 className="music-info DungGeunMo"></h3>
                <div className="play-time-wrap">
                  {/* <!-- <span className="play-time start">00:00</span> --> */}
                  <div className="play-progress-box">
                    <div className="play-progress-bar"></div>
                  </div>
                  {/* <!-- <span className="play-time end">00:00</span> --> */}
                </div>

                
                <div className="music-btn">
                  <button id="btnPause">일시정지</button>
                  <button id="btnPlay">재생</button>
                  <button id="btnNext">다음</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <h3 className="mb-2 font-cyworld text-[#15b1cb] text-sm border-b-1 border-[#15b1cb]">Mini Room</h3>
        <div className="relative">
          <Image src="/images/miniroom.png" alt="미니룸" width={300} height={300} className="w-full"/>
          {/* <span className="absolute top-1/2 left-1/2 translate-x-1/2 -translate-y-[30%] w-[90px] h-[55px] bg-[url('/images/ico_bubble.svg')] bg-no-repeat bg-contain bg-center text-sm flex items-center justify-center text-xs">
            안녕, {username} ! 
          </span> */}
          <div className="absolute top-1/2 left-1/2 translate-x-1/2 -translate-y-[30%] w-fit min-w-[90px] max-w-[320px] rounded-2xl bg-[#fff] px-4 py-3 text-sm text-[#333] text-center shadow-lg text-xs">
            안녕, <br/> {username} ! 

            <div className="absolute -bottom-2 left-5 h-4 w-4 rotate-45 bg-[#fff]" />
          </div>

          <h1 className="clock Digital"></h1>
        </div>
      </div>
      <div className="w-full">
        <h3 className="mb-2 font-cyworld text-[#15b1cb] text-sm border-b-1 border-[#15b1cb]">일촌평</h3>
        <input
          className="w-full border-1 border-[#ddd] focus:outline-[#d1d1d1] px-4 py-2 text-[#333] text-sm"
          type="text"
          value={inputText}
          placeholder="Write a To Do and Press Enter"
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter") addList()
          }}
        />
        <ul className="list-disc pl-4">
          {list.map((item, index) => (
            <li key={index} className="py-2 text-sm text-[#333] marker:text-[#129fce]">
              <div className="flex items-center">
                <span>{item.text}</span>
                <span className="text-[10px] text-[#129fce] ml-2">{item.date} </span>
              </div>
            </li>))}
        </ul>
      </div>
    </div>
    )
}
