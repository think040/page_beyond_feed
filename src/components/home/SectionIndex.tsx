"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/**
 * 메인 페이지 좌상단 파트 내비게이터.
 * - 타이틀: 지금 읽는 파트(01 홈페이지 필요성 …). 파트가 바뀌면 숫자는 굴러서, 단어는 위아래로 넘어가며 바뀝니다.
 * - 파트 목록: 타이틀을 누른 채 끌어 고르고 떼면 이동(목록 밖에서 떼면 취소).
 *   짧게 한 번 누르면 목록이 열린 채로 남고, 파트를 누르면 이동. 키보드는 Enter/Space/↑↓/Esc.
 * - 점: 지금 파트의 하위 섹션 개수만큼. 지금 섹션의 점은 길쭉해지고, 누르면 그 섹션으로 이동합니다.
 *
 * 하위 섹션마다 `data-step="파트 번호(1~5)"`와 `data-step-label="이름"`을 붙입니다(문서 순서대로).
 */
export const chapters = ["홈페이지 필요성", "홈페이지 방향성", "홈페이지 결과물", "홈페이지 상품구성", "마무리"] as const;

type Step = { el: HTMLElement; part: number; label: string };
type Turn = { cur: number; prev: number | null; dir: "up" | "down"; key: number };
type Menu = { open: boolean; mode: "press" | "sticky"; hi: number };

const num = (n: number) => String(n + 1).padStart(2, "0");
const DRAG_PX = 6;
const HOLD_MS = 320;

/** sticky(질문 카드)여도 '원래 자리'의 문서 위치를 구합니다. 같은 프레임 안에서 되돌리므로 화면이 깜빡이지 않습니다. */
function naturalTop(el: HTMLElement) {
  const sticky = getComputedStyle(el).position === "sticky";
  if (sticky) el.style.position = "static";
  const top = el.getBoundingClientRect().top + window.scrollY;
  if (sticky) el.style.position = "";
  return top;
}


export function SectionIndex() {
  const [steps, setSteps] = useState<Step[]>([]);
  const [active, setActive] = useState(0);
  const [turn, setTurn] = useState<Turn>({ cur: 0, prev: null, dir: "up", key: 0 });
  const [shown, setShown] = useState(false);
  const [pressed, setPressed] = useState<number | null>(null);
  const [menu, setMenu] = useState<Menu>({ open: false, mode: "sticky", hi: 0 });

  const partRef = useRef(0);
  const rootRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  /** 손가락이나 마우스 아래에 있는 파트 항목의 번호 (없으면 null).
   *  펼침 애니메이션 중에도 맞게 고르도록, 화면 겹침 대신 각 항목의 위치로 판단합니다. */
  const partAt = (x: number, y: number): number | null => {
    for (let p = 0; p < itemRefs.current.length; p++) {
      const r = itemRefs.current[p]?.getBoundingClientRect();
      if (r && x >= r.left - 8 && x <= r.right + 8 && y >= r.top && y < r.bottom) return p;
    }
    return null;
  };
  const press = useRef<{ x: number; y: number; t: number; dragged: boolean; wasOpen: boolean; touch: boolean } | null>(null);

  // ───────── 스크롤 위치 → 지금 섹션과 파트 ─────────
  useEffect(() => {
    const list: Step[] = Array.from(document.querySelectorAll<HTMLElement>("[data-step]")).map((el) => ({
      el,
      part: Math.max(0, Number(el.dataset.step) - 1),
      label: el.dataset.stepLabel ?? "",
    }));
    if (!list.length) return;
    setSteps(list);
    // 메인 페이지에서만 섹션 단위 스크롤(scroll-snap)을 켭니다.
    document.documentElement.classList.add("home-snap");
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.5;
      let idx = 0;
      list.forEach((s, i) => {
        if (s.el.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
      const part = list[idx].part;
      if (part !== partRef.current) {
        const prev = partRef.current;
        partRef.current = part;
        setTurn((t) => ({ cur: part, prev, dir: part > prev ? "up" : "down", key: t.key + 1 }));
      }
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    setShown(true);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      document.documentElement.classList.remove("home-snap");
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // ───────── 이동 ─────────
  const goTo = useCallback(
    (i: number, focusHeading = true) => {
      const s = steps[i];
      if (!s) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const header = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
      const cs = getComputedStyle(s.el);
      // 질문 카드는 카드가 자리에 멈춘 위치로, 나머지는 섹션 윗변이 상단 메뉴 바로 아래에 오도록
      const offset = cs.position === "sticky" ? parseFloat(cs.top) || header : header;
      const top = i === 0 ? 0 : Math.max(0, naturalTop(s.el) - offset);
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });

      // 키보드·화면 낭독기 사용자를 위해 그 섹션의 제목으로 초점을 옮깁니다(스크롤은 움직이지 않음).
      const heading = focusHeading
        ? (s.el.querySelector<HTMLElement>("h1, h2, h3") ??
          (s.el.dataset.focus ? document.getElementById(s.el.dataset.focus) : null))
        : null;
      if (heading) {
        if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    },
    [steps],
  );

  const goToDot = (i: number) => {
    goTo(i);
    setPressed(i);
    window.setTimeout(() => setPressed((p) => (p === i ? null : p)), 450);
  };

  const goToPart = (part: number) => {
    const i = steps.findIndex((s) => s.part === part);
    setMenu((m) => ({ ...m, open: false }));
    if (i >= 0) goTo(i);
  };

  // ───────── 파트 목록: 열고 닫기 ─────────
  const closeMenu = useCallback((refocus = false) => {
    setMenu((m) => ({ ...m, open: false }));
    if (refocus) triggerRef.current?.focus();
  }, []);

  // 열린 목록(눌러서 열기)은 바깥을 누르거나 스크롤하면 닫힙니다.
  useEffect(() => {
    if (!menu.open || menu.mode !== "sticky") return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) closeMenu();
    };
    let startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 40) closeMenu();
    };
    startY = window.scrollY;
    // 초점이 어디에 있든 Esc로 닫습니다(마우스로 열면 타이틀에 초점이 없을 수 있음).
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(rootRef.current?.contains(document.activeElement) ?? false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menu.open, menu.mode, closeMenu]);

  const setHi = (hi: number, touch: boolean) => {
    setMenu((m) => {
      if (m.hi === hi) return m;
      // 안드로이드: 강조 항목이 바뀔 때 아주 짧게 진동 (아이폰 브라우저는 지원하지 않음)
      if (touch && "vibrate" in navigator) navigator.vibrate?.(8);
      return { ...m, hi };
    });
  };

  // ───────── 타이틀: 누른 채 고르기 / 눌러서 열기 ─────────
  const onTriggerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.preventDefault(); // 글자 선택, 길게 누르기 메뉴 방지
    e.currentTarget.setPointerCapture(e.pointerId);
    press.current = {
      x: e.clientX,
      y: e.clientY,
      t: performance.now(),
      dragged: false,
      wasOpen: menu.open,
      touch: e.pointerType === "touch",
    };
    setMenu({ open: true, mode: "press", hi: turn.cur });
  };

  const onTriggerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    if (!p) return;
    if (!p.dragged && Math.hypot(e.clientX - p.x, e.clientY - p.y) > DRAG_PX) p.dragged = true;
    if (!p.dragged) return;
    const part = partAt(e.clientX, e.clientY);
    if (part !== null) setHi(part, p.touch);
  };

  const onTriggerUp = (e: PointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    press.current = null;
    if (!p) return;
    const held = performance.now() - p.t > HOLD_MS;

    if (p.dragged || held) {
      // 누른 채 골랐다면: 항목 위에서 떼면 이동, 밖에서 떼면 취소
      const part = partAt(e.clientX, e.clientY);
      if (part !== null) goToPart(part);
      else closeMenu();
      return;
    }
    // 짧게 눌렀다 뗐다면: 이미 열려 있었으면 닫고, 아니면 열어 둠
    if (p.wasOpen) closeMenu();
    else setMenu((m) => ({ ...m, open: true, mode: "sticky" }));
  };

  const onTriggerCancel = () => {
    press.current = null;
    closeMenu();
  };

  // ───────── 키보드 ─────────
  // 키보드로 열었으면, 목록이 그려진 뒤 강조 항목으로 초점을 옮깁니다.
  const focusOnOpen = useRef<number | null>(null);
  useEffect(() => {
    if (!menu.open || focusOnOpen.current === null) return;
    const i = focusOnOpen.current;
    focusOnOpen.current = null;
    itemRefs.current[i]?.focus();
  }, [menu.open]);

  const openWithKeyboard = (hi: number) => {
    focusOnOpen.current = hi;
    setMenu({ open: true, mode: "sticky", hi });
  };

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      if (menu.open && e.key !== "ArrowDown") closeMenu();
      else openWithKeyboard(turn.cur);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openWithKeyboard(chapters.length - 1);
    } else if (e.key === "Escape" && menu.open) {
      closeMenu();
    }
  };

  const onItemKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const move = (to: number) => {
      e.preventDefault();
      const n = (to + chapters.length) % chapters.length;
      setMenu((m) => ({ ...m, hi: n }));
      itemRefs.current[n]?.focus();
    };
    if (e.key === "ArrowDown") move(i + 1);
    else if (e.key === "ArrowUp") move(i - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(chapters.length - 1);
    else if (e.key === "Escape") {
      e.preventDefault();
      closeMenu(true);
    } else if (e.key === "Tab") closeMenu();
  };

  // ───────── 그리기 ─────────
  const { cur, prev, dir, key } = turn;
  // 나가는 단어의 움직임이 끝나면 치워서, 표시 폭이 새 단어에 맞춰지게 합니다.
  const settle = () => setTurn((t) => (t.key === key ? { ...t, prev: null } : t));

  const indexed = steps.map((s, i) => ({ ...s, i }));
  const partSteps = indexed.filter((s) => s.part === cur);

  return (
    <nav ref={rootRef} className={`chapter${shown ? " is-shown" : ""}`} aria-label="메인 페이지 섹션 이동">
      <span className="sr-only" role="status">
        {num(cur)} / {num(chapters.length - 1)} {chapters[cur]}
      </span>

      <button
        ref={triggerRef}
        type="button"
        className={`chapter__pill${menu.open ? " is-open" : ""}`}
        aria-haspopup="menu"
        aria-expanded={menu.open}
        aria-controls="chapter-menu"
        aria-label={`지금 ${num(cur)} ${chapters[cur]}. 파트 목록 열기`}
        onPointerDown={onTriggerDown}
        onPointerMove={onTriggerMove}
        onPointerUp={onTriggerUp}
        onPointerCancel={onTriggerCancel}
        onKeyDown={onTriggerKey}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span className="chapter__num" aria-hidden="true">
          <span className="rot">
            {prev !== null && (
              <span key={`pn-${key}`} className={`rot__item rot__item--out-${dir}`} onAnimationEnd={settle}>
                {num(prev)}
              </span>
            )}
            <span key={`cn-${key}`} className={`rot__item${prev !== null ? ` rot__item--in-${dir}` : ""}`}>
              {num(cur)}
            </span>
          </span>
          <span className="chapter__total">/ {num(chapters.length - 1)}</span>
        </span>
        <span className="chapter__word" aria-hidden="true">
          <span className="rot">
            {prev !== null && (
              <span key={`pw-${key}`} className={`rot__item rot__item--out-${dir}`} onAnimationEnd={settle}>
                {chapters[prev]}
              </span>
            )}
            <span key={`cw-${key}`} className={`rot__item${prev !== null ? ` rot__item--in-${dir}` : ""}`}>
              {chapters[cur]}
            </span>
          </span>
        </span>
        <span className="chapter__caret" aria-hidden="true" />
      </button>

      {/* 파트 목록 */}
      <div
        id="chapter-menu"
        className={`chapter-menu${menu.open ? " is-open" : ""}${menu.mode === "press" ? " is-press" : ""}`}
        role="menu"
        aria-label="파트 목록"
        inert={!menu.open}
        style={{ "--hi": menu.hi } as React.CSSProperties}
      >
        <span className="chapter-menu__bar" aria-hidden="true" />
        {chapters.map((name, p) => {
          const ps = indexed.filter((s) => s.part === p);
          return (
            <button
              key={name}
              ref={(el) => {
                itemRefs.current[p] = el;
              }}
              type="button"
              role="menuitem"
              tabIndex={menu.hi === p ? 0 : -1}
              data-part-item={p}
              className={`chapter-menu__item${menu.hi === p ? " is-hi" : ""}${cur === p ? " is-current" : ""}`}
              style={{ "--n": p } as React.CSSProperties}
              aria-current={cur === p ? "true" : undefined}
              onClick={() => goToPart(p)}
              onPointerEnter={(e) => menu.mode === "sticky" && setHi(p, e.pointerType === "touch")}
              onKeyDown={(e) => onItemKey(e, p)}
            >
              <span className="chapter-menu__num">{num(p)}</span>
              <span className="chapter-menu__name">{name}</span>
              <span className="chapter-menu__steps" aria-hidden="true">
                {ps.map((s) => (
                  <i key={s.i} className={s.i <= active ? "is-read" : ""} />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      {/* 지금 파트의 하위 섹션 점 */}
      {partSteps.length > 0 && (
        <ol className={`chapter__dots${menu.open ? " is-hidden" : ""}`} key={`dots-${cur}`}>
          {partSteps.map((s, k) => {
            const state = s.i === active ? "is-active" : s.i < active ? "is-past" : "";
            return (
              <li key={s.i} style={{ "--k": k } as React.CSSProperties}>
                <button
                  type="button"
                  className={`chapter__dot ${state}${pressed === s.i ? " is-pressed" : ""}`}
                  aria-label={`${num(cur)} ${chapters[cur]}, ${k + 1}번째: ${s.label}`}
                  aria-current={s.i === active ? "step" : undefined}
                  onClick={() => goToDot(s.i)}
                >
                  <span className="chapter__dot-mark" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </nav>
  );
}
