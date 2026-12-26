/**
 * 메인 페이지 '다시 재생' 도우미.
 * 섹션이 화면 밖으로 완전히 나가면 움직임을 처음 모습으로 되돌려 두고, 다시 들어오면 처음부터 재생합니다.
 *
 * - snapReset(el): 그 요소와 안쪽의 animation·transition을 잠깐 끈 채(`is-reset`) 클래스를 바꾸게 해서,
 *   되돌아가는 움직임 없이 바로 처음 모습이 되게 합니다. CSS 애니메이션도 이름이 한 번 빠졌다 들어오므로 처음부터 다시 시작합니다.
 * - 동작 줄이기를 켠 경우에는 되돌리지 않습니다(마지막 모습 그대로).
 */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** change()로 클래스를 바꾸는 동안 움직임을 끄고, 다음 프레임에 다시 켭니다. */
export function snapReset(el: Element, change?: () => void, frames = 1) {
  el.classList.add("is-reset");
  change?.();
  void (el as HTMLElement).offsetWidth; // 꺼진 상태를 한 번 그리게 함
  const done = () => el.classList.remove("is-reset");
  if (frames <= 0) {
    done();
    return;
  }
  // React 상태로 클래스가 바뀌는 경우를 위해 프레임을 기다렸다가 다시 켭니다.
  let n = frames;
  const tick = () => (--n < 0 ? done() : requestAnimationFrame(tick));
  requestAnimationFrame(tick);
}

/**
 * 상단 메뉴 높이 + 3px(맞닿은 경계도 "보임"으로 치므로 여유를 둠). 섹션 단위 스크롤은 섹션 윗변을 메뉴 바로 아래에 맞추므로,
 * 앞 섹션의 아랫부분이 메뉴 뒤에 남습니다. '보이는 영역'은 메뉴 아래부터로 봅니다.
 */
export function headerOffset() {
  const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0;
  return Math.ceil(h) + 3;
}

/** rootMargin(네 값)의 위쪽을 메뉴 아래로 바꿉니다. 예: "0px 0px -35% 0px" → "-77px 0px -35% 0px" */
export function belowHeader(margin = "0px 0px 0px 0px") {
  const [, right = "0px", bottom = "0px", left = right] = margin.trim().split(/\s+/);
  return `-${headerOffset()}px ${right} ${bottom} ${left}`;
}

/** 메뉴 높이가 바뀌는 폭(768px)을 넘나들면 cb를 부릅니다. 감시 영역을 다시 만들 때 씁니다. */
export function onHeaderResize(cb: () => void) {
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** 메인 페이지인지 (다른 페이지는 지금처럼 한 번만 재생) */
export function isHomePath(pathname: string | null) {
  return pathname === "/";
}
