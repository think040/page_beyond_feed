"use client";

import Link from "next/link";
import { bizCopy } from "@/content/site";
import { BizPanel, BizSegment, MiniSite, ScopeSegment, useScope } from "@/components/scope/Scope";

/** 추가 B. 제작 범위와 가격: 업종을 고르고, 범위를 고르면 작은 홈페이지가 자랍니다. */
export function ScopePreview() {
  const { biz, setBiz, scope, setScope, dir, scopes } = useScope();
  const s = scopes.find((x) => x.id === scope)!;

  return (
    <div className="scope-block">
      <BizSegment value={biz} onChange={setBiz} />
      <BizPanel biz={biz} dir={dir}>
        <p className="measure scope-lead">{bizCopy[biz].lead}</p>
        <div className="scope-picker">
          <div>
            <ScopeSegment biz={biz} value={scope} onChange={setScope} />
            <div className="scope-detail" aria-live="polite">
              <p className="scope-detail__fit">
                <span key={s.id} className="flip-in">
                  &ldquo;{s.fit}&rdquo;
                </span>
              </p>
              <dl>
                <dt>규모</dt>
                <dd>{s.size}</dd>
                <dt>담는 것</dt>
                <dd>{s.includes.join(", ")}</dd>
                <dt>시작 가격</dt>
                <dd className="scope-price">
                  <span key={s.id} className="flip-in">
                    {s.price}
                  </span>
                </dd>
              </dl>
            </div>
            <p style={{ marginTop: 32 }}>
              <Link href="/price" className="link">
                범위와 가격 자세히 보기
              </Link>
            </p>
          </div>
          <MiniSite biz={biz} scope={scope} />
        </div>
      </BizPanel>
    </div>
  );
}
