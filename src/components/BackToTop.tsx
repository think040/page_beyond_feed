"use client";

import { useEffect, useState } from "react";

/** 하단(푸터)이 보이기 시작하면 나타나는 '맨 위로' 버튼 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    if (!footer || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(e.isIntersecting), { rootMargin: "0px 0px -40px 0px" });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // 키보드 사용자를 위해 초점을 맨 위 로고로 옮깁니다.
    document.querySelector<HTMLElement>(".site-header .logo")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={`to-top${show ? " is-shown" : ""}`}
      onClick={toTop}
      aria-label="맨 위로"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V6M6 11.5 12 5.5l6 6" />
      </svg>
      <span className="to-top__label">TOP</span>
    </button>
  );
}
