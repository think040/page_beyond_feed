"use client";

import { useEffect, useRef } from "react";

/**
 * 첫 화면 글자 뒤 배경: 로고를 크게, 아주 옅게.
 * - 처음 열 때: 흩어져 있던 피드 타일 9칸이 제자리로 모이고, 가운데에서 새싹이 자랍니다.
 * - 스크롤하면: 원이 넓어지고 타일 사이가 벌어지며 새싹이 더 자랍니다(좁은 피드 → 넓은 공간).
 * 장식이므로 화면 낭독기는 건너뜁니다.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduce.matches) return el.style.setProperty("--hp", "0");
      const h = el.parentElement?.offsetHeight || window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.9)));
      el.style.setProperty("--hp", p.toFixed(4));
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

  const tiles = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const dx = c - 1;
      const dy = r - 1;
      const order = (2 - r) * 3 + c;
      tiles.push(
        <span
          key={`${r}-${c}`}
          className="hb-tile"
          style={{ "--dx": dx, "--dy": dy, gridRow: r + 1, gridColumn: c + 1 } as React.CSSProperties}
        >
          <span className="hb-tile__in" style={{ animationDelay: `${150 + order * 70}ms` }} />
        </span>,
      );
    }
  }

  return (
    <div ref={ref} className="hero-backdrop" aria-hidden="true">
      <div className="hb-circle" />
      <div className="hb-grid">{tiles}</div>
      <svg className="hb-sprout" viewBox="0 0 100 100">
        <path className="hb-stem" d="M50 100 C50 80 51 64 50 44" pathLength={1} />
        <path className="hb-leaf hb-leaf--l" d="M50 60 C38 60 26 54 20 42 C32 39 44 44 50 60 Z" />
        <path className="hb-leaf hb-leaf--r" d="M50 52 C60 50 72 42 78 28 C64 26 54 35 50 52 Z" />
      </svg>
    </div>
  );
}
