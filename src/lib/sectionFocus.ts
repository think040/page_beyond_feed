"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { headerOffset, isHomePath, prefersReducedMotion, snapReset } from "./replay";

/**
 * 메인 페이지 섹션 포커스 관리자 (판정 기준을 한 곳에 모읍니다)
 *
 * - 섹션: 문서 순서대로의 [data-step] 요소.
 * - 포커스 선: 상단 메뉴 아래 '보이는 영역'의 가운데 가로선. 윗변이 이 선을 넘은 마지막 섹션 하나가 '포커스된 섹션'입니다.
 *   섹션은 위아래로 이어져 있으므로 "포커스 선(얇은 박스)과 겹치는 섹션"을 고르는 AABB 판정과 같고,
 *   화면보다 긴 섹션(질문 3개, 가격)도 항상 정확히 하나만 고릅니다. 좌상단 내비게이터와 같은 결과를 씁니다.
 * - 섹션 상태: 대기 → (포커스를 받으면) 재생 → (보이는 영역에서 완전히 나가면) 대기.
 *   재생이 되면 섹션에 `is-focus`, 섹션 안의 [data-reveal]에 `is-in`을 붙입니다.
 *   대기로 돌아갈 때는 움직임 없이 바로 처음 모습이 되게 합니다(snapReset). 반쯤 보이는 동안에는 되돌리지 않습니다.
 * - 다시 재생되는 모션은 CSS 애니메이션으로 만듭니다(트랜지션은 되감기며 엉킴).
 * - 동작 줄이기를 켜면 한 번 재생된 섹션은 그대로 둡니다.
 */

type Snapshot = { active: HTMLElement | null; index: number };

let steps: HTMLElement[] = [];
const playing = new Set<HTMLElement>();
const listeners = new Set<() => void>();
let snapshot: Snapshot = { active: null, index: -1 };

function emit() {
  listeners.forEach((fn) => fn());
}
/** 포커스·재생 상태가 바뀔 수 있을 때마다 fn을 부릅니다(스크롤 프레임마다). 끊는 함수를 돌려줍니다. */
export function subscribeFocus(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** 그 섹션이 지금 재생 상태인지 */
export function isStepPlaying(el: Element | null) {
  return !!el && playing.has(el as HTMLElement);
}

function play(step: HTMLElement) {
  if (playing.has(step)) return;
  playing.add(step);
  step.classList.add("is-focus");
  step.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
}

function reset(step: HTMLElement) {
  if (!playing.has(step)) return;
  playing.delete(step);
  // 다시 재생되는 모션은 모두 애니메이션이라 클래스가 빠지는 즉시 처음 모습이 됩니다(React 상태로 바뀌는 공감 섹션도 같음).
  // 그래서 프레임을 기다리지 않고 바로 되돌립니다. 기다리면 그동안 막 다시 포커스된 섹션의 재생까지 막힙니다.
  snapReset(
    step,
    () => {
      step.classList.remove("is-focus");
      step.querySelectorAll("[data-reveal]").forEach((el) => el.classList.remove("is-in"));
    },
    0,
  );
}

/** 메인 페이지에서 한 번 시작합니다(SectionFocus 컴포넌트). 끝낼 때 부르는 함수를 돌려줍니다. */
export function startSectionFocus() {
  steps = Array.from(document.querySelectorAll<HTMLElement>("[data-step]"));
  const once = prefersReducedMotion();
  // 처음부터 재생 상태로 그려 둔 섹션(첫 화면 is-focus)은 재생 중으로 셉니다. 보이지 않으면 아래 update에서 대기로 돌아갑니다.
  steps.forEach((el) => {
    if (el.classList.contains("is-focus")) playing.add(el);
  });
  let frame = 0;

  const update = () => {
    frame = 0;
    const top = headerOffset();
    const vh = window.innerHeight;
    const line = top + (vh - top) / 2;

    let index = steps.length ? 0 : -1;
    const rects = steps.map((el) => el.getBoundingClientRect());
    rects.forEach((r, i) => {
      if (r.top <= line) index = i;
    });
    const active = steps[index] ?? null;
    if (active) play(active);

    // 재생 중이지만 포커스가 아닌 섹션: 보이는 영역(메뉴 아래)에서 완전히 나가면 대기로
    if (!once) {
      steps.forEach((el, i) => {
        if (el === active || !playing.has(el)) return;
        const r = rects[i];
        if (r.bottom <= top || r.top >= vh - 3) reset(el);
      });
    }

    if (active !== snapshot.active) snapshot = { active, index };
    emit(); // 재생/대기 상태도 바뀌었을 수 있으므로 매번 알림(구독자는 바뀐 값만 반영)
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
    steps = [];
    playing.clear();
    snapshot = { active: null, index: -1 };
  };
}

const getSnapshot = () => snapshot;

/** 지금 포커스된 섹션 요소 (구독 콜백 안에서 읽을 때) */
export function getActiveStep() {
  return snapshot.active;
}
const serverSnapshot: Snapshot = { active: null, index: -1 };

/** 지금 포커스된 섹션(요소와 순번). 좌상단 내비게이터, 질문 3개가 씁니다. */
export function useActiveStep() {
  return useSyncExternalStore(subscribeFocus, getSnapshot, () => serverSnapshot);
}

/**
 * 이 요소가 속한 섹션이 재생 중인지. 메인 페이지에서는 섹션 포커스를 따르고(다시 재생),
 * 다른 페이지(예: /work의 사례 화면)에서는 화면에 한 번 들어오면 true로 남습니다.
 */
export function useSectionPlay<T extends HTMLElement>(onceMargin = "100000px 0px -35% 0px") {
  const ref = useRef<T>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const step = el.closest<HTMLElement>("[data-step]");
    if (step && isHomePath(window.location.pathname)) {
      const sync = () => setPlay(playing.has(step));
      sync();
      return subscribeFocus(sync);
    }
    if (!("IntersectionObserver" in window)) {
      setPlay(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPlay(true);
          io.disconnect();
        }
      },
      { rootMargin: onceMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onceMargin]);

  return [ref, play] as const;
}
