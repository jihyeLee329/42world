"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const singerArray = [
  "키네틱플로우",
  "에픽하이",
  "박효신",
  "프리스타일",
];

const titleArray = [
  "몽환의숲",
  "우산",
  "눈의꽃",
  "Y",
];

const musicArray = [
  "키네틱플로우-몽환의숲.mp3",
  "에픽하이-우산.mp3",
  "박효신-눈의꽃.mp3",
  "프리스타일-y.mp3",
];


export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentAudio, setCurrentAudio] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // 재생
  const playMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.volume = 1;
    audioRef.current.play();
    setIsPlaying(true);
  };


  // 일시정지
  const pauseMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  };

  // 곡 변경
  const loadMusic = (index:number = currentAudio) => {
    setCurrentAudio(index);
    setTimeout(() => {
      playMusic();
    }, 0);

  };

  // 다음 곡
  const handleNextButton = () => {
    setCurrentAudio(prev => {
      const next = prev + 1;
      return next >= musicArray.length ? 0 : next;
    });
    setTimeout(() => {
      playMusic();
    },0);
  };


  // 현재 시간 업데이트
  useEffect(()=>{
    const audio = audioRef.current;
    if(!audio) return;
    const updateTime = ()=>{
      if(audio.duration){
        const percent =
          (audio.currentTime / audio.duration) * 100;
        setProgress(percent);
      }
    };

    audio.addEventListener(
      "timeupdate",
      updateTime
    );

    return ()=>{
      audio.removeEventListener(
        "timeupdate",
        updateTime
      );
    };


  },[]);


  // 곡 변경될 때 audio source 변경
  useEffect(()=>{
    const audio = audioRef.current;
    if(!audio) return;
    audio.load();
  },[currentAudio]);


  return (
    <div id="music" className="music">
      <audio
        ref={audioRef}
        onEnded={handleNextButton}
      >
        <source
          src={`/images/mp3/${musicArray[currentAudio]}`}
        />
      </audio>
      <div className="flex py-3">
        <Image
          width={50}
          height={50}
          className={`
            rounded-full
            ${
              isPlaying 
              ? "animate-rotate-album"
              : ""
            }
          `}
          src={`/images/mp3/music_${currentAudio}.jpg`}
          alt=""
        />
        <div className="ml-4 flex-1">
          <p className="font-cyworld text-sm">
            {singerArray[currentAudio]} - {titleArray[currentAudio]}
          </p>
          <div>
            <div className="w-full border-1 border-[#ddd] h-[3px] bg-white">
              <div className="bg-black h-[3px]"
                style={{
                  width:`${progress}%`
                }}
              />
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-3">
            <button onClick={pauseMusic} className="cursor-pointer">
              <Image width={15} height={15} src="/images/mp3/icon-pause.png" alt="일시정지" />
            </button>
            <button onClick={playMusic} className="cursor-pointer">
              <Image width={15} height={15} src="/images/mp3/icon-play.png" alt="재생" />
            </button>
            <button onClick={handleNextButton} className="cursor-pointer">
              <Image width={15} height={15} src="/images/mp3/icon-next.png" alt="다음" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

}