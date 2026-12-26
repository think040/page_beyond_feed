"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { bizCopy, bizes, bizOf, scopeSets, type BizId, type ScopeId } from "@/content/site";
import { handoff } from "@/lib/handoff";

const first: Record<BizId, ScopeId> = { craft: "inform", brand: "story" };

/**
 * 고른 업종과 범위. 업종마다 고른 범위를 따로 기억하고, 지금 고른 것은 신청서까지 따라갑니다.
 * dir: 업종을 바꾼 방향(1 = 오른쪽 칸으로, -1 = 왼쪽 칸으로). 처음 그릴 때는 0이라 움직이지 않습니다.
 */
export function useScope() {
  const [biz, setBizState] = useState<BizId>("craft");
  const [picked, setPicked] = useState<Record<BizId, ScopeId>>(first);
  const [dir, setDir] = useState(0);

  useEffect(() => {
    const saved = handoff.getScope();
    const savedBiz = handoff.getBiz();
    if (saved && Object.values(scopeSets).some((set) => set.some((s) => s.id === saved))) {
      const b = bizOf(saved);
      setBizState(b);
      setPicked((p) => ({ ...p, [b]: saved }));
    } else if (savedBiz === "craft" || savedBiz === "brand") {
      setBizState(savedBiz);
    }
  }, []);

  const setBiz = (b: BizId) => {
    if (b === biz) return;
    const order = bizes.map((x) => x.id);
    setDir(order.indexOf(b) > order.indexOf(biz) ? 1 : -1);
    setBizState(b);
    handoff.setBiz(b);
    handoff.setScope(picked[b]);
  };
  const setScope = (id: ScopeId) => {
    setPicked((p) => ({ ...p, [biz]: id }));
    handoff.setScope(id);
  };

  return { biz, setBiz, scope: picked[biz], setScope, dir, scopes: scopeSets[biz] };
}

/**
 * 세그먼트 스위치(라디오 그룹). 배경 조각이 고른 칸으로 미끄러져 옮겨 갑니다.
 * 클릭으로 고르고, 방향키로도 고를 수 있습니다.
 */
export function Segment<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { id: T; name: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [ready, setReady] = useState(false);
  const index = Math.max(
    0,
    options.findIndex((o) => o.id === value),
  );

  // 고른 칸의 위치와 폭을 재서 배경 조각을 옮깁니다. 글꼴이 늦게 들어와 폭이 바뀌어도 다시 잽니다.
  useLayoutEffect(() => {
    const el = root.current;
    const btn = refs.current[index];
    if (!el || !btn) return;
    const place = () => {
      el.style.setProperty("--seg-x", `${btn.offsetLeft}px`);
      el.style.setProperty("--seg-w", `${btn.offsetWidth}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => ro.disconnect();
  }, [index]);

  // 처음 자리를 잡은 뒤에야 미끄러지게 해, 첫 화면에서 조각이 날아오지 않게 합니다.
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const d =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + options.length) % options.length;
    onChange(options[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      ref={root}
      className={`seg${ready ? " is-ready" : ""}${className ? ` ${className}` : ""}`}
      role="radiogroup"
      aria-label={label}
    >
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={o.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          tabIndex={value === o.id ? 0 : -1}
          className="seg__btn"
          onClick={() => onChange(o.id)}
          onKeyDown={(e) => onKey(e, i)}
        >
          {o.name}
        </button>
      ))}
    </div>
  );
}

/** 공방 · 작은 브랜드 */
export function BizSegment({ value, onChange }: { value: BizId; onChange: (b: BizId) => void }) {
  return <Segment options={bizes} value={value} onChange={onChange} label="업종 고르기" className="seg--biz" />;
}

/** 업종에 맞는 세 범위(공방: 알리기 · 신청받기 · 판매하기 / 작은 브랜드: 소개하기 · 진열하기 · 판매하기) */
export function ScopeSegment({
  biz,
  value,
  onChange,
}: {
  biz: BizId;
  value: ScopeId;
  onChange: (id: ScopeId) => void;
}) {
  return (
    <Segment
      options={scopeSets[biz]}
      value={value}
      onChange={onChange}
      label={biz === "craft" ? "공방 제작 범위 고르기" : "작은 브랜드 제작 범위 고르기"}
    />
  );
}

/** 업종을 바꾸면 안의 내용이 바꾼 방향에서 짧게 밀려 들어옵니다(처음 그릴 때는 그대로). */
export function BizPanel({ biz, dir, children }: { biz: BizId; dir: number; children: ReactNode }) {
  const cls = dir > 0 ? " biz-in biz-in--next" : dir < 0 ? " biz-in biz-in--prev" : "";
  return (
    <div key={biz} className={`biz-panel${cls}`}>
      {children}
    </div>
  );
}

/** 작은 홈페이지 그림: 고른 범위만큼 페이지가 더해지거나 빠집니다. 페이지 이름은 업종을 따릅니다. */
export function MiniSite({ biz, scope }: { biz: BizId; scope: ScopeId }) {
  const set = scopeSets[biz];
  const lv = Math.max(
    0,
    set.findIndex((s) => s.id === scope),
  );
  const names = bizCopy[biz].pages;
  const pages = [
    { name: names[0], min: 0, blocks: ["hero", "", "", "accent", "ink"] },
    { name: names[1], min: 1, blocks: ["", "accent", "", "accent"] },
    { name: names[2], min: 1, blocks: ["", "", "", "ink"] },
    { name: names[3], min: 2, blocks: ["accent", "", "ink"] },
  ];
  const s = set[lv];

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
