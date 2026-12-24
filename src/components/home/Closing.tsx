"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { worries, type WorryId } from "@/content/site";
import { handoff } from "@/lib/handoff";
import { LogoMark } from "@/components/LogoMark";

/** 9. 닫는 글: 망설임을 하나 고르면 신청서에 미리 적힙니다. 고르지 않아도 버튼은 작동합니다. */
export function Closing() {
  const [worry, setWorry] = useState<WorryId | null>(null);

  useEffect(() => {
    setWorry(handoff.getWorry());
  }, []);

  const pick = (id: WorryId) => {
    const next = worry === id ? null : id;
    setWorry(next);
    handoff.setWorry(next);
  };

  const picked = worries.find((w) => w.id === worry);

  return (
    <section className="section bg-green closing" aria-labelledby="closing-title" data-step="5" data-step-label="닫는 글">
      <div className="closing__sprout" data-reveal="play" aria-hidden="true">
        <LogoMark size={220} />
      </div>
      <div className="container closing__content">
        <h2 id="closing-title" className="h-section title-reveal" data-reveal>
          사장님의 진심은 이미 충분합니다.
          <br className="br-pc" /> 손님에게 닿을 길만 있으면 됩니다.
        </h2>
        <p className="voice-q" style={{ color: "var(--ink)", marginTop: 32 }} id="closing-q">
          지금 사장님의 손님은, 무엇을 망설이고 있을까요?
        </p>
        <div className="worry-choices" role="radiogroup" aria-labelledby="closing-q">
          {worries.map((w) => (
            <button
              key={w.id}
              type="button"
              role="radio"
              aria-checked={worry === w.id}
              className="worry-btn"
              onClick={() => pick(w.id)}
            >
              {w.label}
            </button>
          ))}
        </div>
        <p className="worry-echo small" aria-live="polite">
          {picked ? (picked.prefill ? "고르신 답은 신청서에 미리 적어 둘게요." : "괜찮습니다. 상담에서 함께 찾아봐요.") : ""}
        </p>
        <div className="closing__cta">
          <Link href="/contact" className="btn">
            함께 찾아보기
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <p className="small" style={{ marginTop: 12 }}>
            상담 신청서로 이동합니다
          </p>
        </div>
      </div>
    </section>
  );
}
