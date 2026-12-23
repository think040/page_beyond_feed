"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Qa = { q: string; body: React.ReactNode; a: string };

const items: Qa[] = [
  {
    q: "여긴 뭐 하는 곳이지?",
    body: (
      <>
        손님은 잘 모르는 곳에 마음을 열지 않습니다.
        <br className="br-pc" /> 화려한 화면보다 <strong>분명한 한마디</strong>를 먼저 건넵니다.
        <br className="br-pc" /> 사진과 움직임은 그 말을 돕는 만큼만 씁니다.
      </>
    ),
    a: "아, 내가 찾던 곳이네.",
  },
  {
    q: "나한테 맞을까?",
    body: (
      <>
        처음인데 괜찮을지, 혼자 가도 될지, 생각과 다르면 어쩌지.
        <br className="br-pc" /> 손님은 이런 걱정을 묻지 않고 조용히 나갑니다.
        <br className="br-pc" /> 그래서 손님의 자리에서 먼저 묻고, 먼저 답합니다.
      </>
    ),
    a: "내 마음을 아는구나. 여기라면 괜찮겠다.",
  },
  {
    q: "믿어도 될까?",
    body: (
      <>
        마지막 망설임은 가격보다 사람일 때가 있습니다.
        <br className="br-pc" /> 누가, 어떤 마음으로 만드는지 보여 줍니다.
        <br className="br-pc" /> 한 번 팔고 끝나는 곳이 아니라는 것도요.
      </>
    ),
    a: "이분께 맡기고 싶다. 다음에도 여기로 와야지.",
  },
];

/**
 * 6~8. 손님의 자문자답 — 쌓이는 카드
 * 카드가 화면에 멈춰 서고, 다음 카드가 올라와 앞 카드를 덮습니다(덮인 카드는 살짝 작아지고 흐려짐).
 * 카드가 자리에 멈추면 대답이 흐린 회색에서 진한 연두로 물듭니다. 대답은 처음부터 읽힙니다.
 */
export function QaStack() {
  const listRef = useRef<HTMLOListElement>(null);
  const [inked, setInked] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>(".qa-card"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        cards.forEach((c) => c.style.setProperty("--cover", "0"));
        setInked(items.map(() => true));
        return;
      }
      const vh = window.innerHeight;
      const rects = cards.map((c) => c.getBoundingClientRect());
      cards.forEach((card, i) => {
        const stickTop = parseFloat(getComputedStyle(card).top) || 0;
        // 다음 카드가 이 카드를 얼마나 덮었는지 (0~1)
        const next = rects[i + 1];
        const cover = next ? Math.min(1, Math.max(0, (rects[i].top + rects[i].height - next.top) / rects[i].height)) : 0;
        card.style.setProperty("--cover", cover.toFixed(3));
        // 카드가 자리에 멈추거나(sticky) 화면 가운데를 넘으면 대답이 물듭니다
        if (rects[i].top <= stickTop + 4 || rects[i].top < vh * 0.4) {
          setInked((prev) => (prev[i] ? prev : prev.map((v, k) => (k === i ? true : v))));
        }
      });
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="section qa-section" aria-labelledby="qa-title">
      <div className="container">
        <h2 id="qa-title" className="sr-only">
          손님의 질문과 대답
        </h2>
        <ol ref={listRef} className="qa-stack">
          {items.map((it, i) => (
            <li
              key={it.q}
              className={`qa-card qa-card--${i + 1}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="qa-card__in">
                <p className="qa-card__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")} <span>/ 03</span>
                </p>
                <h3 className="voice-q">&ldquo;{it.q}&rdquo;</h3>
                <p className="qa__body measure">{it.body}</p>
                <p className={`voice-a qa__answer ink-answer${inked[i] ? " is-inked" : ""}`}>
                  <span className="qa__arrow" aria-hidden="true">
                    →
                  </span>
                  &ldquo;{it.a}&rdquo;
                </p>
                {i === items.length - 1 && (
                  <p style={{ marginTop: 28 }}>
                    <Link href="/about" className="link">
                      만드는 사람 이야기 읽기
                    </Link>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
