"use client";

import { useId, useState } from "react";

/** 자주 묻는 질문: 누르면 질문이 진해지며 답이 아래로 펼쳐집니다. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <div>
      {items.map((it, i) => {
        const isOpen = open === i;
        const qid = `${base}-q${i}`;
        const aid = `${base}-a${i}`;
        return (
          <div className="faq-item" key={it.q}>
            <h3 style={{ margin: 0 }}>
              <button
                id={qid}
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={aid}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{it.q}</span>
                <span className="faq-q__icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={aid} role="region" aria-labelledby={qid} className={`faq-a${isOpen ? " is-open" : ""}`} inert={!isOpen}>
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
