/**
 * 피드너머 로고 마크 (인스타 프로필 이미지 기반)
 * 연두 원 + 3×3 피드 타일 + 가운데 윗칸에서 자라는 새싹.
 * 재생 순서: 타일이 차례로 놓임 → 줄기가 자람 → 잎 두 장이 펼쳐짐 (약 1.2초)
 *
 * - `play`: false면 처음부터 완성된 모습으로 그립니다.
 * - `replay`: 값이 바뀔 때마다 처음부터 다시 재생합니다(예: 로고에 마우스를 올릴 때).
 */
const TILE = 11;
const GAP = 3.5;
const X0 = 50 - (TILE * 3 + GAP * 2) / 2;
const Y0 = 47;

export function LogoMark({
  size = 32,
  play = true,
  replay = 0,
  className = "",
  title,
}: {
  size?: number;
  play?: boolean;
  replay?: number;
  className?: string;
  title?: string;
}) {
  const tiles = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const i = r * 3 + c;
      // 아래 줄부터 위로 쌓이는 순서
      const order = (2 - r) * 3 + c;
      tiles.push(
        <rect
          key={i}
          className="lm-tile"
          x={X0 + c * (TILE + GAP)}
          y={Y0 + r * (TILE + GAP)}
          width={TILE}
          height={TILE}
          rx={2.4}
          style={{ animationDelay: `${order * 45}ms` }}
        />,
      );
    }
  }

  return (
    <svg
      key={replay}
      className={`logo-mark${play ? " is-playing" : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <radialGradient id="lm-bg" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#E6F2D3" />
          <stop offset="100%" stopColor="#CFE8A9" />
        </radialGradient>
      </defs>
      <circle className="lm-bg" cx="50" cy="50" r="50" fill="url(#lm-bg)" />
      <g className="lm-tiles">{tiles}</g>
      <path className="lm-stem" d="M50 50 C50 42 50.5 36 50 27" pathLength={1} />
      <path className="lm-leaf lm-leaf--l" d="M50 33 C44 33 38 30 35 24 C41 22.5 47 25 50 33 Z" />
      <path className="lm-leaf lm-leaf--r" d="M50 29 C55 28 61 24 64 17 C57 16 52 20.5 50 29 Z" />
    </svg>
  );
}
