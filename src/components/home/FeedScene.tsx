"use client";

import { useEffect, useRef, useState } from "react";
import { useSectionPlay } from "@/lib/sectionFocus";
import { WeightWave } from "@/components/WeightWave";

/**
 * 2. 공감 + 3. 전환
 * - 2번: 휴대폰 폭 기둥 안의 게시물. '좋아요'를 눌러도 '주문'은 그대로입니다.
 * - 3번: 화면 전체가 연두 바탕인 고정 섹션입니다(3차 수정에서 기둥이 열리는 움직임을 뺌).
 */
export function FeedScene() {
  // 섹션 포커스를 받으면 재생하고, 보이는 영역에서 완전히 나가면 처음 모습으로 돌아갑니다(lib/sectionFocus.ts).
  const [ref, seen] = useSectionPlay<HTMLElement>();
  return (
    <div className="feed-scene">
      <section
        ref={ref}
        className={`feed-column${seen ? " is-play" : ""}`}
        aria-labelledby="empathy-title"
        data-step="1"
        data-step-label="공감"
      >
        <GhostPost pos="top" />
        <article className="feed-post feed-post--main">
          <h2 id="empathy-title" className="h-section">
            &lsquo;좋아요&rsquo;는 느는데,
            <br className="br-pc" /> 왜 주문은 그대로일까요?
          </h2>
          <div className="stack" style={{ marginTop: 24 }}>
            <p>
              상품이 부족해서가 아닐 수 있어요.
              <br className="br-pc" /> 손님은 지금 <mark className="hl">쉬려고 인스타</mark>를 보는 중이니까요.
            </p>
            <p>
              사장님의 게시물 위에는 친구 소식이,
              <br className="br-pc" /> 아래에는 웃긴 영상이 있습니다.
              <br className="br-pc" /> 마음에 들어도, 손가락은 이미 다음으로 넘어갑니다.
            </p>
          </div>
          <LikeBar play={seen} />
        </article>
        <GhostPost pos="bottom" />
      </section>
      <Opening />
    </div>
  );
}

/** 위아래의 다른 게시물(친구 소식, 웃긴 영상 자리). 글자 없이 회색 줄만 */
function GhostPost({ pos }: { pos: "top" | "bottom" }) {
  return (
    <div className={`feed-post feed-post--ghost feed-post--${pos}`} aria-hidden="true">
      <div style={{ width: "100%" }}>
        <div className="ghost-lines">
          <div className="ghost-bar" style={{ width: "86%" }} />
          <div className="ghost-bar" style={{ width: "62%" }} />
        </div>
      </div>
    </div>
  );
}

const AUTO_START_MS = 2000; // 등장 → 흔들기 → 형광펜 뒤에 좋아요가 쌓이기 시작
const AUTO_LIKES = 13; // 128 → 141
const AUTO_STEP_MS = 75;

type Float = { id: number; x: number };

/**
 * 좋아요 줄. 섹션에 들어오면 좋아요가 저절로 쌓이고(작은 하트가 떠오름), 주문은 그대로인 채 흔들린 뒤
 * "좋아요는 쌓이는데, 주문은 그대로예요."가 올라옵니다. 손님이 직접 눌러도 하트가 튀고 떠오릅니다.
 */
function LikeBar({ play }: { play: boolean }) {
  const [likes, setLikes] = useState(128);
  const [pop, setPop] = useState(0);
  const [liked, setLiked] = useState(false);
  const [floats, setFloats] = useState<Float[]>([]);
  const [noteOpen, setNoteOpen] = useState(false);
  const [orderShake, setOrderShake] = useState(false);
  const floatId = useRef(0);

  const addLike = () => {
    setLikes((n) => n + 1);
    setPop((n) => n + 1);
    setLiked(true);
    const id = ++floatId.current;
    setFloats((f) => [...f.slice(-8), { id, x: Math.round(Math.random() * 28 - 14) }]);
  };

  useEffect(() => {
    if (!play) {
      // 화면 밖으로 나가면 처음 모습(128, 누르지 않음)으로 되돌려, 다시 들어오면 다시 쌓이게 합니다.
      setLikes(128);
      setLiked(false);
      setPop(0);
      setFloats([]);
      setNoteOpen(false);
      setOrderShake(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLikes((n) => n + AUTO_LIKES);
      setLiked(true);
      setNoteOpen(true);
      return;
    }
    const timers: number[] = [];
    for (let k = 0; k < AUTO_LIKES; k++) {
      // 처음엔 빠르게, 끝으로 갈수록 조금씩 느려지게
      timers.push(window.setTimeout(addLike, AUTO_START_MS + k * AUTO_STEP_MS + k * k * 3));
    }
    const doneAt = AUTO_START_MS + AUTO_LIKES * AUTO_STEP_MS + AUTO_LIKES * AUTO_LIKES * 3;
    timers.push(window.setTimeout(() => setOrderShake(true), doneAt + 150));
    timers.push(window.setTimeout(() => setNoteOpen(true), doneAt + 550));
    return () => timers.forEach(clearTimeout);
  }, [play]);

  return (
    <>
      <div className="like-bar">
        <button type="button" className={`like-btn${pop ? " is-pop" : ""}`} aria-pressed={liked} onClick={addLike}>
          <span className="like-heart">
            <svg viewBox="0 0 24 24" aria-hidden="true" key={`svg-${pop}`}>
              <path d={HEART} />
            </svg>
            {floats.map((f) => (
              <svg
                key={f.id}
                className="like-float"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={{ "--x": `${f.x}px` } as React.CSSProperties}
                onAnimationEnd={() => setFloats((all) => all.filter((x) => x.id !== f.id))}
              >
                <path d={HEART} />
              </svg>
            ))}
          </span>
          <span className="like-count">
            좋아요{" "}
            <span className={`like-num${pop ? " is-bump" : ""}`} key={`n-${pop}`}>
              {likes}
            </span>
          </span>
        </button>
        <span className={`order-count${orderShake ? " is-shake" : ""}`}>주문 0</span>
      </div>
      <div className={`like-note${noteOpen ? " is-open" : ""}`} aria-live="polite">
        <p>{noteOpen ? "좋아요는 쌓이는데, 주문은 그대로예요." : "\u00a0"}</p>
      </div>
    </>
  );
}

const HEART = "M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.6-7.5 10-7.5 10Z";

/** 3. 전환: 화면 전체가 연두 바탕인 고정 섹션 (배경 움직임 없음) */
function Opening() {
  return (
    <section className="opening opening--static" aria-labelledby="opening-title" data-step="1" data-step-label="여행지">
      <div className="opening__text">
        <h2 id="opening-title" className="opening__title title-reveal" data-reveal>
          여행지에서는 왜<br className="br-pc" /> 지갑이 쉽게 열릴까요?
        </h2>
        <div className="opening__body measure" data-reveal>
          <p>장소가 바뀌면 마음도 바뀌기 때문입니다.</p>
          <p>
            온라인도 같습니다.
            <br className="br-pc" /> 피드를 벗어나 <WeightWave text="내 브랜드만 있는 공간" variant="strong" />에 들어오면,
            <br className="br-pc" /> 손님은 넘겨 보기를 멈추고 들여다보기 시작합니다.
          </p>
        </div>
      </div>
    </section>
  );
}
