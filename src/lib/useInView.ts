"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 요소가 정해진 영역에 한 번 들어오면 true가 되고, 그 뒤로는 그대로 남습니다.
 * 빠르게 지나쳐도 놓치지 않도록, 위쪽 여백을 크게 주면 "기준선보다 위로 지나감"도 포함됩니다.
 */
export function useOnceInView<T extends Element>(rootMargin = "-40% 0px -40% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, seen]);

  return [ref, seen] as const;
}
