"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { scopes, type ScopeId } from "@/content/site";
import { handoff } from "@/lib/handoff";

/** 고른 범위. 신청서까지 따라갑니다. */
export function useScope(initial: ScopeId = "inform") {
  const [scope, setScopeState] = useState<ScopeId>(initial);
  useEffect(() => {
    const saved = handoff.getScope();
    if (saved && scopes.some((s) => s.id === saved)) setScopeState(saved);
  }, []);
  const setScope = (id: ScopeId) => {
    setScopeState(id);
    handoff.setScope(id);
  };
  return [scope, setScope] as const;
}

/** 알리기 · 신청받기 · 판매하기 (라디오 그룹, 방향키로도 고를 수 있습니다) */
export function ScopeSegment({
  value,
  onChange,
  label = "제작 범위 고르기",
}: {
  value: ScopeId;
  onChange: (id: ScopeId) => void;
  label?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + scopes.length) % scopes.length;
    onChange(scopes[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {scopes.map((s, i) => (
        <button
          key={s.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={value === s.id}
          tabIndex={value === s.id ? 0 : -1}
          className="seg__btn"
          onClick={() => onChange(s.id)}
          onKeyDown={(e) => onKey(e, i)}
        >
          {s.name}
        </button>
      ))}
    </div>
  );
}

const level: Record<ScopeId, number> = { inform: 0, apply: 1, sell: 2 };

/** 작은 홈페이지 그림: 고른 범위만큼 페이지가 더해지거나 빠집니다. */
export function MiniSite({ scope }: { scope: ScopeId }) {
  const lv = level[scope];
  const pages = [
    { name: "소개", min: 0, blocks: ["hero", "", "", "accent", "ink"] },
    { name: "클래스", min: 1, blocks: ["", "accent", "", "accent"] },
    { name: "신청서", min: 1, blocks: ["", "", "", "ink"] },
    { name: "결제", min: 2, blocks: ["accent", "", "ink"] },
  ];
  const s = scopes.find((x) => x.id === scope)!;

  return (
    <figure className="mini-site" aria-hidden="true">
      <div className="mini-site__pages">
        {pages.map((p) => (
          <div key={p.name} className={`mini-page${lv < p.min ? " is-off" : ""}`}>
            <span className="mini-page__name">{p.name}</span>
            {p.blocks.map((b, i) => (
              <span key={i} className={`mini-block${b ? ` mini-block--${b}` : ""}`} />
            ))}
          </div>
        ))}
      </div>
      <figcaption className="mini-site__caption">
        {s.name} · {s.size}
      </figcaption>
    </figure>
  );
}
