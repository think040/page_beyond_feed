"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "@/components/LogoMark";

/**
 * 첫 로딩 인트로 (메인, 방문 중 한 번) + '로고 다시 보기'.
 * 로고가 그려지고 '피드'가 한 글자씩 올라온 뒤, 붙어 있던 '너머'가 양옆으로 벌어집니다(좁은 데서 넓게).
 * 잠깐 멈췄다가 부드럽게 사라지고, 그 사이 히어로가 아래에서 올라옵니다.
 *
 * 첫 로딩에 보여 줄지는 layout의 첫 스크립트가 <html class="intro">로 미리 정합니다(깜빡임 방지).
 * 다시 보기는 `replayIntro()`(→ "bf:intro-replay" 이벤트)로 엽니다.
 * 아무 곳이나 누르거나 키를 누르면 바로 건너뜁니다.
 */
const HOLD_MS = 2300; // 글자 애니메이션이 끝나고 잠깐 멈출 때까지
const FADE_MS = 550; // 사라지는 시간
const REPLAY_EVENT = "bf:intro-replay";

export function replayIntro() {
  window.dispatchEvent(new Event(REPLAY_EVENT));
}

export function Intro() {
  // 바뀔 때마다 인트로 화면을 새로 붙여 애니메이션을 처음부터 다시 재생합니다.
  const [run, setRun] = useState(0);

  useEffect(() => {
    const onReplay = () => {
      const html = document.documentElement;
      html.classList.remove("intro-leaving");
      html.classList.add("intro");
      // 첫 화면을 처음 모습으로 되돌려 두고(인트로 화면이 덮고 있어 보이지 않음), 인트로가 사라질 때
      // finish()가 hero-go를 다시 붙여 첫 로딩 때처럼 히어로 등장·블러 인이 재생되게 합니다.
      html.classList.remove("hero-go");
      setRun((r) => r + 1);
    };
    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_EVENT, onReplay);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;

    let done = false;
    const timers: number[] = [];
    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("bf:intro", "1");
      } catch {}
      html.classList.add("intro-leaving");
      // 인트로가 사라지기 시작할 때 히어로가 올라오기 시작합니다(다시 보기 때도 처음부터 다시).
      html.classList.add("hero-go");
      timers.push(
        window.setTimeout(() => {
          html.classList.remove("intro", "intro-leaving");
        }, FADE_MS),
      );
    };

    timers.push(window.setTimeout(finish, HOLD_MS));
    const skip = () => finish();
    // 다시 보기 버튼을 누른 그 클릭이 바로 건너뛰기로 잡히지 않도록 한 프레임 뒤부터 받습니다.
    const arm = requestAnimationFrame(() => {
      window.addEventListener("pointerdown", skip, { once: true });
      window.addEventListener("keydown", skip, { once: true });
      window.addEventListener("wheel", skip, { once: true, passive: true });
    });

    return () => {
      cancelAnimationFrame(arm);
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      // 인트로 도중 다른 페이지로 가서 인트로 화면이 사라졌을 때만 정리합니다.
      // (개발 모드에서 한 번 더 붙었다 떨어지는 경우, 다시 보기로 새로 시작하는 경우는 그대로 둠)
      if (!done) {
        window.setTimeout(() => {
          if (!document.querySelector(".intro-screen")) {
            html.classList.remove("intro", "intro-leaving");
            html.classList.add("hero-go");
          }
        }, 0);
      }
    };
  }, [run]);

  return (
    <div className="intro-screen" aria-hidden="true" key={run}>
      <div className="intro-screen__inner">
        <LogoMark size={150} />
        <div className="intro-word">
          <span className="intro-word__mark">
            <span className="intro-ch" style={{ "--c": 0 } as React.CSSProperties}>
              <span>피</span>
            </span>
            <span className="intro-ch" style={{ "--c": 1 } as React.CSSProperties}>
              <span>드</span>
            </span>
            <span className="intro-beyond">너머</span>
          </span>
          <span className="intro-word__tag">홈페이지 제작</span>
        </div>
      </div>
    </div>
  );
}
