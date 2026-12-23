"use client";

import Link from "next/link";
import { scopes, type ScopeId } from "@/content/site";
import { MiniSite, ScopeSegment, useScope } from "@/components/scope/Scope";

const rows: { label: string; get: (s: (typeof scopes)[number]) => string }[] = [
  { label: "맞는 사장님", get: (s) => s.fit },
  { label: "규모", get: (s) => s.size },
  { label: "담는 것", get: (s) => s.includes.join(", ") },
  { label: "시작 가격", get: (s) => s.price },
  { label: "제작 기간", get: (s) => s.period },
];

/** 세 범위 비교표. 고른 범위가 표에서 표시되고, 신청서까지 따라갑니다. */
export function PriceCompare() {
  const [scope, setScope] = useScope();
  const picked = (id: ScopeId) => (id === scope ? "is-picked" : undefined);

  return (
    <>
      <div className="scope-picker" style={{ marginTop: 40 }}>
        <div>
          <p className="small muted" id="scope-hint" style={{ marginBottom: 12 }}>
            범위를 고르면 그림과 표가 함께 바뀝니다. 고른 범위는 상담 신청서에 미리 선택됩니다.
          </p>
          <ScopeSegment value={scope} onChange={setScope} />
        </div>
        <MiniSite scope={scope} />
      </div>

      {/* PC: 세로선 없는 표 */}
      <div className="price-table-wrap">
        <table className="price-table">
          <caption className="sr-only">제작 범위별 비교</caption>
          <thead>
            <tr>
              <td />
              {scopes.map((s) => (
                <th key={s.id} scope="col" className={picked(s.id)}>
                  {s.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {scopes.map((s) => (
                  <td key={s.id} className={picked(s.id)} style={r.label === "시작 가격" ? { fontWeight: 800 } : undefined}>
                    {r.get(s)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 휴대폰: 범위별로 위아래로 쌓음 */}
      <div className="price-stack">
        {scopes.map((s) => (
          <section key={s.id} className={`price-stack__item ${picked(s.id) ?? ""}`} style={picked(s.id) ? { background: "var(--green-pale)", padding: "20px 16px 8px" } : undefined}>
            <h3 style={{ fontSize: 22, fontWeight: 800 }}>{s.name}</h3>
            <dl>
              {rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.get(s)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <p style={{ marginTop: 24 }}>
        <Link href="/contact" className="link">
          고른 범위로 상담 신청하기
        </Link>
      </p>
    </>
  );
}
