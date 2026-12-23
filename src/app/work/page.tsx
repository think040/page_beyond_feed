import type { Metadata } from "next";
import { samples } from "@/content/site";
import { PageIntro } from "@/components/PageIntro";
import { PageEnd } from "@/components/PageEnd";
import { SampleFrame } from "@/components/SampleFrame";

export const metadata: Metadata = {
  title: "만든 홈페이지, 피드너머",
  description: "공방과 스튜디오 샘플을 직접 눌러 보세요.",
};

export default function WorkPage() {
  return (
    <>
      <PageIntro question="정말 잘 만드나?" title="말한 대로 만들었습니다. 직접 눌러 보세요.">
        <p>
          아래 사이트는 모두 <strong>가상의 브랜드로 만든 샘플</strong>입니다. 소개를 읽고, 고르고, 신청하는 길을 손님처럼 따라가 보세요.
        </p>
      </PageIntro>

      {samples.map((s, i) => (
        <section key={s.id} className="work-item" aria-labelledby={`work-${s.id}`}>
          <div className="container work-item__grid">
            <div>
              <p className="eyebrow">
                샘플 {i + 1} · {s.kind}
              </p>
              <h2 id={`work-${s.id}`} className="h-section" style={{ marginTop: 4 }}>
                {s.name}
              </h2>
              <span className="sample-tag">가상 브랜드 샘플</span>
              <p style={{ marginTop: 20 }}>{s.summary}</p>
              <ol className="work-steps" style={{ marginTop: 36 }}>
                <li>
                  <span className="k">1. 손님의 망설임</span>
                  {s.hesitation}
                </li>
                <li>
                  <span className="k">2. 그래서 한 일</span>
                  {s.whatWeDid}
                </li>
                <li>
                  <span className="k">3. 화면</span>
                  휴대폰으로 먼저 열어 보시길 권합니다. 손님 대부분이 인스타 링크를 눌러 휴대폰으로 들어오기 때문입니다.
                </li>
                <li>
                  <span className="k">4. 결과</span>
                  <span className="muted">가상의 브랜드라 아직 숫자와 후기가 없습니다. 실제 고객의 사례가 생기면 그때 적겠습니다.</span>
                </li>
              </ol>
              <p style={{ marginTop: 32 }}>
                <a className="link" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name} 직접 열어 보기<span className="new-tab">(새 탭)</span>
                </a>
              </p>
            </div>
            <SampleFrame sample={s} />
          </div>
        </section>
      ))}

      <PageEnd title="사장님 브랜드라면 무엇을 먼저 보여 줄까요?" />
    </>
  );
}
