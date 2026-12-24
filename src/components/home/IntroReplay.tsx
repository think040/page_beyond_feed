"use client";

import { useState } from "react";
import { LogoMark } from "@/components/LogoMark";
import { replayIntro } from "./Intro";

/** 첫 섹션 우상단: 첫 로딩 때 나온 로고 인트로를 다시 봅니다. 마우스를 올리면 작은 로고가 다시 그려집니다. */
export function IntroReplay() {
  const [hover, setHover] = useState(0);
  return (
    <button
      type="button"
      className="intro-replay"
      onClick={replayIntro}
      onMouseEnter={() => setHover((h) => h + 1)}
      aria-label="피드너머 로고 애니메이션 다시 보기"
    >
      <LogoMark size={22} replay={hover} />
      <span aria-hidden="true">다시 보기</span>
      <svg className="intro-replay__icon" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
        <path d="M13 8a5 5 0 1 1-1.6-3.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M13 2.5v2.8h-2.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
