import type { Metadata } from "next";
import { commonIncludes, extraCosts, faqs, process, promises } from "@/content/site";
import { PageIntro } from "@/components/PageIntro";
import { PageEnd } from "@/components/PageEnd";
import { PriceCompare } from "@/components/price/PriceCompare";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "홈페이지 제작 가격, 피드너머",
  description: "알리기, 신청받기, 판매하기. 필요한 만큼만 만듭니다.",
};

export default function PricePage() {
  return (
    <>
      <PageIntro question="나한테 맞고, 얼마지?" title="공방과 작은 가게에 맞춰, 필요한 만큼만 만듭니다.">
        <p>범위의 이름은 기능이 아니라 사장님이 하려는 일로 지었습니다. 소개 한 장으로 시작해도 충분하고, 신청과 판매는 필요해질 때 더하면 됩니다.</p>
      </PageIntro>

      <section className="section bg-pale" style={{ paddingTop: 64 }} aria-labelledby="scopes-title">
        <div className="container">
          <h2 id="scopes-title" className="h-section">
            세 가지 범위
          </h2>
          <PriceCompare />
          <div style={{ marginTop: 48 }} className="measure">
            <p>
              <strong>모든 범위에 들어가는 것:</strong> {commonIncludes.join(", ")}.
            </p>
            <p className="muted" style={{ marginTop: 12 }}>
              온라인 클래스처럼 드문 기능은 따로 상의해 정합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="extra-title">
        <div className="container">
          <h2 id="extra-title" className="h-section">
            따로 드는 비용
          </h2>
          <ul className="list-rows" style={{ marginTop: 32 }}>
            {extraCosts.map((c) => (
              <li key={c.item}>
                <span className="k">{c.item}</span>
                <span>{c.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="process-title">
        <div className="container">
          <h2 id="process-title" className="h-section">
            진행 순서
          </h2>
          <p className="measure muted" style={{ marginTop: 16 }}>
            단계마다 사장님이 준비하실 것도 함께 적었습니다.
          </p>
          <ol className="steps" style={{ marginTop: 32 }}>
            {process.map((p) => (
              <li key={p.step}>
                <span className="k">{p.step}</span>
                <p className="muted small" style={{ marginTop: 4 }}>
                  준비할 것: {p.prepare}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="promise-title">
        <div className="container">
          <h2 id="promise-title" className="h-section">
            약속
          </h2>
          <ul className="list-rows" style={{ marginTop: 32 }}>
            {promises.map((c) => (
              <li key={c.item}>
                <span className="k">{c.item}</span>
                <span>{c.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="faq-title">
        <div className="container">
          <h2 id="faq-title" className="h-section" style={{ marginBottom: 24 }}>
            자주 묻는 질문
          </h2>
          <Faq items={faqs} />
        </div>
      </section>

      <PageEnd title="고른 범위가 맞는지, 상담에서 함께 확인해요." note="가격 페이지에서 고른 범위는 신청서에 미리 선택되어 있습니다." />
    </>
  );
}
