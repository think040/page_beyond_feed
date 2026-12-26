"use client";

import { useState } from "react";

/**
 * 블러 인: 흐릿하고 옅은 글자가 한 글자씩 또렷해지며 나타납니다.
 * 처음 움직일 때는 CSS가 정합니다(부모 클래스 + 지연).
 * 마우스를 올리거나 누르면:
 * - hover="blur"(기본): 블러 인이 한 번 더 지나갑니다.
 * - hover="weight": 또렷한 채로 굵기만 숨 쉬듯 바뀝니다(800 → 400 → 900 → 800, 한 글자씩). 첫 화면 '홈페이지' '결정'.
 *   굵기는 글자 안쪽 칸(.bi__in)에서 움직이므로 블러 인(.bi__c)과 서로 건드리지 않습니다.
 *   다 움직이면 표시를 떼어, 섹션을 다시 재생할 때 굵기 변화가 따라 재생되지 않게 합니다.
 * 단어 안에서 줄이 바뀌지 않게 단어마다 묶고, 화면 낭독기에는 원문을 그대로 둡니다.
 */
export function BlurIn({
  text,
  from = 0,
  className = "",
  hover = "blur",
}: {
  text: string;
  from?: number;
  className?: string;
  hover?: "blur" | "weight";
}) {
  const [again, setAgain] = useState(0);
  const [breath, setBreath] = useState(0);
  const [breathing, setBreathing] = useState(false);

  const onEnter = () => {
    if (hover === "weight") {
      setBreath((n) => n + 1);
      setBreathing(true);
    } else {
      setAgain((n) => n + 1);
    }
  };
  const onEnd = (e: React.AnimationEvent) => {
    if (e.animationName === "bi-breath" && (e.target as HTMLElement).dataset.last) setBreathing(false);
  };

  // 블러 인이 다시 지나갈 때는 첫 글자부터 순번을 매깁니다(앞 단어를 기다리지 않게).
  let ci = again ? 0 : from;
  let bi = 0;
  const total = Array.from(text.replace(/ /g, "")).length;

  return (
    <span
      className={`bi${again ? " bi--again" : ""}${breathing ? " bi--breathing" : ""} ${className}`}
      onPointerEnter={onEnter}
      onAnimationEnd={hover === "weight" ? onEnd : undefined}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" key={again}>
        {text.split(" ").map((word, wi) => (
          <span key={wi}>
            {wi > 0 && " "}
            <span className="bi__w">
              {Array.from(word).map((ch, k) => {
                const b = bi++;
                return (
                  <span key={k} className="bi__c" style={{ "--ci": ci++ } as React.CSSProperties}>
                    {hover === "weight" ? (
                      <span
                        key={breath}
                        className="bi__in"
                        style={{ "--bi": b } as React.CSSProperties}
                        data-last={b === total - 1 ? "1" : undefined}
                      >
                        {ch}
                      </span>
                    ) : (
                      ch
                    )}
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
