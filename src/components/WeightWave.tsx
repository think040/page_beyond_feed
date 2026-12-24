"use client";

import { useState } from "react";

/**
 * 굵기 변화(가변 폰트) 물결: 글자 하나씩 굵어지는 물결이 지나갑니다.
 * 언제 처음 움직일지는 CSS가 정합니다(부모 클래스 + 지연). 마우스를 올리거나 누르면 한 번 더 지나갑니다.
 * - variant "hero": 가늘게(300) → 부풀었다(900) → 문장 굵기(800)
 * - variant "strong": 본문 굵기(400) → 부풀었다(900) → 굵게(800) 남음
 * - from: 글자 순번 시작값(앞 단어 물결에 이어서 움직이게)
 * 화면 낭독기에는 단어 그대로 읽히도록 나눈 글자는 숨기고 원문을 따로 둡니다.
 */
export function WeightWave({
  text,
  variant,
  from = 0,
}: {
  text: string;
  variant: "hero" | "strong";
  from?: number;
}) {
  const [again, setAgain] = useState(0);
  return (
    <span
      className={`ww ww--${variant}${again ? " ww--again" : ""}`}
      onPointerEnter={() => setAgain((n) => n + 1)}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" key={again}>
        {Array.from(text).map((ch, i) => (
          <span key={i} className="ww__c" style={{ "--ci": again ? i : i + from } as React.CSSProperties}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}
