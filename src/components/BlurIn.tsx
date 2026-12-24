"use client";

import { useState } from "react";

/**
 * 블러 인: 흐릿하고 옅은 글자가 한 글자씩 또렷해지며 나타납니다.
 * 처음 움직일 때는 CSS가 정합니다(부모 클래스 + 지연). 마우스를 올리거나 누르면 한 번 더 지나갑니다.
 * 단어 안에서 줄이 바뀌지 않게 단어마다 묶고, 화면 낭독기에는 원문을 그대로 둡니다.
 */
export function BlurIn({ text, from = 0, className = "" }: { text: string; from?: number; className?: string }) {
  const [again, setAgain] = useState(0);
  let ci = again ? 0 : from;
  return (
    <span className={`bi${again ? " bi--again" : ""} ${className}`} onPointerEnter={() => setAgain((n) => n + 1)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" key={again}>
        {text.split(" ").map((word, wi) => (
          <span key={wi}>
            {wi > 0 && " "}
            <span className="bi__w">
              {Array.from(word).map((ch, k) => (
                <span key={k} className="bi__c" style={{ "--ci": ci++ } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
