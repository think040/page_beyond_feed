"use client";

import { useEffect, useState } from "react";
import type { Sample } from "@/content/site";
import { useSectionPlay } from "@/lib/sectionFocus";

/**
 * 사례 화면. PC는 마우스를 올리면, 휴대폰은 스크롤해서 화면 가운데에 오면
 * 안쪽 페이지가 천천히 내려갑니다. 누르면 실제 사이트가 새 탭으로 열립니다.
 *
 * 화면 사진이 준비되면 public/work/{id}.png 로 넣고 `image`를 넘기면 모형 대신 사진이 나옵니다.
 */
export function SampleFrame({ sample, image, children }: { sample: Sample; image?: string; children?: React.ReactNode }) {
  // 메인: 섹션 포커스를 받으면 내려가고, 섹션이 보이는 영역에서 나가면 위로 되돌림. /work: 화면 가운데에 오면 한 번.
  const [ref, seen] = useSectionPlay<HTMLAnchorElement>();
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  const host = sample.url.replace(/^https?:\/\//, "");

  return (
    <a
      ref={ref}
      className="sample-card"
      href={sample.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${sample.name} (${sample.kind}) 샘플 사이트 열기, 새 탭`}
    >
      <div className="sample-frame">
        <div className="sample-frame__bar" aria-hidden="true">
          <span className="sample-frame__dot" />
          <span className="sample-frame__dot" />
          <span className="sample-frame__dot" />
          <span className="sample-frame__url">{host}</span>
        </div>
        <div className="sample-frame__view">
          <div className={`sample-frame__page${touch && seen ? " is-scrolling" : ""}`}>
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt="" />
            ) : sample.id === "lumea" ? (
              <MockLumea />
            ) : (
              <MockAtelier />
            )}
          </div>
        </div>
      </div>
      {children}
    </a>
  );
}

function MockAtelier() {
  const clay = "#c99a74";
  const sand = "#efe3d6";
  return (
    <div className="mock" aria-hidden="true" style={{ background: "#fbf8f4" }}>
      <div className="mock__nav">
        <span className="mock__logo" style={{ background: "#5a3d2b" }} />
        <span className="mock__links">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="mock__hero" style={{ background: clay }}>
        <span className="mock__line" style={{ width: "62%" }} />
        <span className="mock__line" style={{ width: "40%" }} />
      </div>
      <div className="mock__text">
        <i style={{ width: "90%" }} />
        <i style={{ width: "76%" }} />
        <i style={{ width: "54%" }} />
      </div>
      <div className="mock__row">
        <span className="mock__tile" style={{ background: sand }} />
        <span className="mock__tile" style={{ background: "#e2cdb8" }} />
        <span className="mock__tile" style={{ background: sand }} />
      </div>
      <div className="mock__text">
        <i style={{ width: "40%", background: "#5a3d2b" }} />
        <i style={{ width: "84%" }} />
        <i style={{ width: "70%" }} />
      </div>
      <span className="mock__cta" style={{ background: "#5a3d2b" }} />
      <div className="mock__row">
        <span className="mock__tile" style={{ background: "#e2cdb8" }} />
        <span className="mock__tile" style={{ background: sand }} />
        <span className="mock__tile" style={{ background: "#e2cdb8" }} />
      </div>
      <div className="mock__text">
        <i style={{ width: "88%" }} />
        <i style={{ width: "60%" }} />
      </div>
      <span className="mock__cta" style={{ background: clay }} />
    </div>
  );
}

function MockLumea() {
  return (
    <div className="mock" aria-hidden="true" style={{ background: "#14130f" }}>
      <div className="mock__nav">
        <span className="mock__logo" style={{ background: "#f3e7c4" }} />
        <span className="mock__links">
          <i style={{ background: "#3a372e" }} />
          <i style={{ background: "#3a372e" }} />
          <i style={{ background: "#3a372e" }} />
        </span>
      </div>
      <div
        className="mock__hero"
        style={{
          height: 190,
          background: "radial-gradient(circle at 60% 35%, #ffe7a3 0, #c9923b 18%, #2a2418 55%, #14130f 75%)",
        }}
      >
        <span className="mock__line" style={{ width: "50%", background: "rgba(243,231,196,.9)" }} />
        <span className="mock__line" style={{ width: "32%", background: "rgba(243,231,196,.6)" }} />
      </div>
      <div className="mock__row">
        <span className="mock__tile" style={{ background: "#2a261d" }} />
        <span className="mock__tile" style={{ background: "#3b3222" }} />
        <span className="mock__tile" style={{ background: "#2a261d" }} />
      </div>
      <div className="mock__text">
        <i style={{ width: "70%", background: "#3a372e" }} />
        <i style={{ width: "86%", background: "#3a372e" }} />
        <i style={{ width: "48%", background: "#3a372e" }} />
      </div>
      <span className="mock__cta" style={{ background: "#e0b45c" }} />
      <div className="mock__row">
        <span className="mock__tile" style={{ background: "#3b3222" }} />
        <span className="mock__tile" style={{ background: "#2a261d" }} />
        <span className="mock__tile" style={{ background: "#3b3222" }} />
      </div>
    </div>
  );
}
