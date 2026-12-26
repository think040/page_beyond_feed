"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BlurIn } from "@/components/BlurIn";
import { getActiveStep, isStepPlaying, subscribeFocus } from "@/lib/sectionFocus";

type Qa = { theme: string; q: string; body: React.ReactNode; a: string };

const items: Qa[] = [
  {
    theme: "메시지 중심",
    q: "여긴 뭐 하는 곳이지?",
    body: (
      <>
        손님은 잘 모르는 곳에 마음을 열지 않습니다.
        <br className="br-pc" /> 화려한 화면보다{" "}
        <strong>
          <BlurIn text="분명한 한마디" />
        </strong>
        를 먼저 건넵니다.
        <br className="br-pc" /> 사진과 움직임은 그 말을 돕는 만큼만 씁니다.
      </>
    ),
    a: "아, 내가 찾던 곳이네.",
  },
  {
    theme: "공감의 위치",
    q: "나한테 맞을까?",
    body: (
      <>
        처음인데 괜찮을지, 혼자 가도 될지, 생각과 다르면 어쩌지.
        <br className="br-pc" /> 손님은 이런 걱정을 묻지 않고 조용히 나갑니다.
        <br className="br-pc" /> 그래서{" "}
        <strong>
          <BlurIn text="손님의 자리에서 먼저 묻고, 먼저 답합니다." />
        </strong>
      </>
    ),
    a: "내 마음을 아는구나. 여기라면 괜찮겠다.",
  },
  {
    theme: "지속적인 성장",
    q: "믿어도 될까?",
    body: (
      <>
        마지막 망설임은 가격보다{" "}
        <strong>
          <BlurIn text="사람" />
        </strong>
        일 때가 있습니다.
        <br className="br-pc" /> 누가, 어떤 마음으로 만드는지 보여 줍니다.
        <br className="br-pc" /> 한 번 팔고 끝나는 곳이 아니라는 것도요.
      </>
    ),
    a: "이분께 맡기고 싶다. 다음에도 여기로 와야지.",
  },
];

/**
 * 6~8. 손님의 자문자답 — 크로스페이드
 * 카드 상자 없이, 화면 가운데 한 자리(무대)에 질문 하나씩. 스크롤이 다음 칸에 닿으면 앞 글은 사라지고
 * 다음 글이 0.6초 동안 겹쳐 나타납니다. 나타날 때 번호 옆 타이틀과 대답이 단어마다 아래에서 떠오르고,
 * 대답은 이어서 연두로 물듭니다. 앞 질문으로 돌아오면 다시 떠오릅니다.
 *
 * 무대(sticky)는 화면 높이 3칸짜리 길 위에 붙어 있고, 칸마다 보이지 않는 표식(.qa-seg)이 있어
 * 섹션 단위 스크롤·좌상단 점 버튼이 이 표식에 맞춰 멈춥니다.
 */
export function QaStack() {
  const segRefs = useRef<(HTMLDivElement | null)[]>([]);
  // -1: 아직 질문 섹션에 들어오지 않음(질문이 하나도 보이지 않음). 들어오는 순간 질문 1이 나타나며 재생됩니다.
  const [active, setActive] = useState(-1);

  // 섹션 포커스 관리자(lib/sectionFocus.ts)를 따릅니다: 질문 칸이 포커스되면 그 질문,
  // 포커스가 아래 섹션으로 나가도 질문 길이 보이는 동안은 그대로, 질문 칸이 모두 보이는 영역에서 나가면 -1(처음 모습).
  useEffect(() => {
    const segs = segRefs.current.filter(Boolean) as HTMLDivElement[];
    const sync = () => {
      const focus = getActiveStep();
      const i = segs.indexOf(focus as HTMLDivElement);
      if (i >= 0) return setActive(i);
      // 포커스가 질문보다 위(여는 글)로 가면 바로 -1. 여는 글은 화면보다 짧아 무대가 아래에 걸려 보이므로,
      // 보이는 동안 유지하면 돌아올 때 질문 1이 다시 재생되지 않습니다.
      const above = !!focus && !!segs[0] && !!(segs[0].compareDocumentPosition(focus) & Node.DOCUMENT_POSITION_PRECEDING);
      if (above || !segs.some((seg) => isStepPlaying(seg))) setActive(-1);
    };
    sync();
    return subscribeFocus(sync);
  }, []);

  // 키보드로 보이지 않는 질문 안(3번의 링크)에 들어가면 그 질문 칸으로 이동해 보이게 합니다.
  // (좌상단 점 버튼이 제목에 초점을 옮길 때는 이미 스크롤 중이므로 링크만 다룹니다)
  const reveal = (e: React.FocusEvent, i: number) => {
    if (i !== active && (e.target as HTMLElement).tagName === "A")
      segRefs.current[i]?.scrollIntoView({ block: "start" });
  };

  return (
    <section className="qa-section" aria-labelledby="qa-title">
      <h2 id="qa-title" className="sr-only">
        손님의 질문과 대답
      </h2>
      <div className="qa-track" style={{ "--n": items.length } as React.CSSProperties}>
        {items.map((it, i) => (
          <div
            key={it.q}
            className="qa-seg"
            aria-hidden="true"
            style={{ "--i": i } as React.CSSProperties}
            data-step="2"
            data-step-label={it.q}
            data-focus={`qa-q-${i + 1}`}
            ref={(el) => {
              segRefs.current[i] = el;
            }}
          />
        ))}
        <div className="qa-stage">
          <ol className="qa-stage__list">
            {items.map((it, i) => (
              <li
                key={it.q}
                className={`qa-card${i === active ? " is-arrived" : ""}`}
                aria-current={i === active ? "true" : undefined}
                onFocus={(e) => reveal(e, i)}
              >
                <p className="qa-card__num">
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, "0")} <span>/ 03</span>
                  </span>
                  <span className="qa-card__theme">
                    <RiseWords text={it.theme} />
                  </span>
                </p>
                <h3 id={`qa-q-${i + 1}`} className="voice-q">
                  &ldquo;{it.q}&rdquo;
                </h3>
                <p className="qa__body measure">{it.body}</p>
                <p className={`voice-a qa__answer ink-answer${i === active ? " is-inked" : ""}`}>
                  <span className="rise-w" aria-hidden="true">
                    <span className="qa__arrow" style={{ "--wi": 3 } as React.CSSProperties}>
                      →
                    </span>
                  </span>
                  <RiseWords text={`\u201c${it.a}\u201d`} from={4} />
                </p>
                {i === items.length - 1 && (
                  <p className="qa__more">
                    <Link href="/about" className="link">
                      만드는 사람 이야기 읽기
                    </Link>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** 단어마다 가려 두었다가, 부모(.qa-card)가 나타나면 아래에서 떠오르게 나눕니다. from: 시작 순번(늦게 시작) */
function RiseWords({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((w, wi) => (
        <span key={wi}>
          {wi > 0 && " "}
          <span className="rise-w">
            <span style={{ "--wi": wi + from } as React.CSSProperties}>{w}</span>
          </span>
        </span>
      ))}
    </>
  );
}
