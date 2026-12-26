"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { belowHeader, isHomePath, onHeaderResize, prefersReducedMotion, snapReset } from "@/lib/replay";

/**
 * [data-reveal] 요소가 화면 아래쪽 15% 선을 넘으면 `is-in`을 붙입니다.
 * 스크립트가 없으면 처음부터 다 보입니다(.js 클래스가 있을 때만 숨김).
 *
 * - 다른 페이지: 한 번만. 빠르게 지나쳐도 놓치지 않게 기준선 위쪽 전체를 감시 영역으로 둡니다.
 * - 메인 페이지: 섹션([data-step]) 안의 요소는 섹션 포커스 관리자(lib/sectionFocus.ts)가 맡으므로 건너뜁니다.
 *   섹션 밖의 요소(푸터 로고)만 여기서 다룹니다: 들어오면 재생, 보이는 영역(상단 메뉴 아래)에서 완전히 나가면 처음 모습으로.
 * - 동작 줄이기를 켰다면 메인 페이지도 한 번만입니다.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const home = isHomePath(pathname);
    const all = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const els = home ? all.filter((el) => !el.closest("[data-step]")) : all;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    if (!home || prefersReducedMotion()) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "100000px 0px -15% 0px" },
      );
      els.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));
      return () => io.disconnect();
    }

    let stop = watchReplay(els);
    const off = onHeaderResize(() => {
      stop();
      stop = watchReplay(els);
    });
    return () => {
      off();
      stop();
    };
  }, [pathname]);

  return null;
}

/** 들어옴: 메뉴 아래 ~ 화면 아래 15% 선 / 나감: 메뉴 아래 보이는 영역에서 완전히 벗어남 */
function watchReplay(els: HTMLElement[]) {
  const enter = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) e.target.classList.add("is-in");
    },
    { rootMargin: belowHeader("0px 0px -15% 0px") },
  );
  const leave = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting && e.target.classList.contains("is-in")) {
          snapReset(e.target, () => e.target.classList.remove("is-in"), 0);
        }
      }
    },
    { rootMargin: belowHeader("0px 0px -3px 0px") },
  );
  els.forEach((el) => {
    enter.observe(el);
    leave.observe(el);
  });
  return () => {
    enter.disconnect();
    leave.disconnect();
  };
}
