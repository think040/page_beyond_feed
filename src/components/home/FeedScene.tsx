"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 2. 공감 + 3. 전환
 * - 2번: 휴대폰 폭 기둥 안의 게시물. '좋아요'를 눌러도 '주문'은 그대로입니다.
 * - 3번: 스크롤한 만큼 기둥이 화면 끝까지 열리고 바탕이 연두로 바뀝니다. 되돌리면 다시 좁아집니다.
 */
export function FeedScene() {
  return (
    <div className="feed-scene">
      <section className="feed-column" aria-labelledby="empathy-title">
        <GhostPost label="친구 소식" />
        <article className="feed-post feed-post--main">
          <h2 id="empathy-title" className="h-section">
            &lsquo;좋아요&rsquo;는 느는데,
            <br className="br-pc" /> 왜 주문은 그대로일까요?
          </h2>
          <div className="stack" style={{ marginTop: 24 }}>
            <p>
              상품이 부족해서가 아닐 수 있어요.
              <br className="br-pc" /> 손님은 지금 쉬려고 인스타를 보는 중이니까요.
            </p>
            <p>
              사장님의 게시물 위에는 친구 소식이,
              <br className="br-pc" /> 아래에는 웃긴 영상이 있습니다.
              <br className="br-pc" /> 마음에 들어도, 손가락은 이미 다음으로 넘어갑니다.
            </p>
          </div>
          <LikeBar />
        </article>
        <GhostPost label="웃긴 영상" />
      </section>
      <Opening />
    </div>
  );
}

function GhostPost({ label }: { label: string }) {
  return (
    <div className="feed-post feed-post--ghost" aria-hidden="true">
      <div style={{ width: "100%" }}>
        <span>{label}</span>
        <div className="ghost-lines">
          <div className="ghost-bar" style={{ width: "86%" }} />
          <div className="ghost-bar" style={{ width: "62%" }} />
        </div>
      </div>
    </div>
  );
}

function LikeBar() {
  const [likes, setLikes] = useState(128);
  const [presses, setPresses] = useState(0);
  const [pop, setPop] = useState(0);

  const onLike = () => {
    setLikes((n) => n + 1);
    setPresses((n) => n + 1);
    setPop((n) => n + 1);
  };

  const noteOpen = presses >= 3;

  return (
    <>
      <div className="like-bar">
        <button
          type="button"
          className={`like-btn${pop ? " is-pop" : ""}`}
          aria-pressed={presses > 0}
          onClick={onLike}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" key={`svg-${pop}`}>
            <path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.6-7.5 10-7.5 10Z" />
          </svg>
          <span className="like-count">
            좋아요{" "}
            <span className={`like-num${pop ? " is-bump" : ""}`} key={`n-${pop}`}>
              {likes}
            </span>
          </span>
        </button>
        <span className="order-count">주문 0</span>
      </div>
      <div className={`like-note${noteOpen ? " is-open" : ""}`} aria-live="polite">
        <p>{noteOpen ? "좋아요는 쌓이는데, 주문은 그대로예요." : ""}</p>
      </div>
    </>
  );
}

function Opening() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        el.style.setProperty("--p", "1");
        return;
      }
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      // 기둥의 윗변이 화면 아래에 닿을 때 0, 화면 위쪽 15%에 올라오면 1
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.85)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener("change", update);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="opening" aria-labelledby="opening-title">
      <div className="opening__panel">
        <div className="opening__text">
          <h2 id="opening-title" className="opening__title">
            여행지에서는 왜<br className="br-pc" /> 지갑이 쉽게 열릴까요?
          </h2>
          <div className="opening__body measure">
            <p>장소가 바뀌면 마음도 바뀌기 때문입니다.</p>
            <p>
              온라인도 같습니다.
              <br className="br-pc" /> 피드를 벗어나 내 브랜드만 있는 공간에 들어오면,
              <br className="br-pc" /> 손님은 넘겨 보기를 멈추고 들여다보기 시작합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
