import Link from "next/link";
import { samples } from "@/content/site";
import { FeedScene } from "@/components/home/FeedScene";
import { QaStack } from "@/components/home/QaStack";
import { ScopePreview } from "@/components/home/ScopePreview";
import { Closing } from "@/components/home/Closing";
import { SampleFrame } from "@/components/SampleFrame";
import { SectionIndex } from "@/components/home/SectionIndex";
import { SectionFocus } from "@/components/home/SectionFocus";
import { Intro } from "@/components/home/Intro";
import { IntroReplay } from "@/components/home/IntroReplay";
import { BlurIn } from "@/components/BlurIn";
import { WeightWave } from "@/components/WeightWave";

export default function HomePage() {
  return (
    <div className="home">
      {/* 좌상단 요약 타이틀 (01 홈페이지 필요성 … 05 마무리) */}
      <Intro />
      <SectionIndex />
      {/* 섹션 포커스: 보이는 영역 가운데 선에 걸린 섹션 하나를 재생, 완전히 나가면 처음 모습으로 */}
      <SectionFocus />

      {/* 1부. 왜 홈페이지가 필요한가 — 01 홈페이지 필요성 */}

      {/* 1. 첫 화면 */}
      {/* 첫 화면은 처음부터 재생 상태(is-focus)로 그립니다. 다시 재생은 섹션 포커스 관리자가 맡습니다. */}
      <section className="hero is-focus" aria-labelledby="hero-title" data-step="1" data-step-label="첫 화면">
        <IntroReplay />
        <div className="container hero__content">
          <h1 id="hero-title" className="h-hero">
            <span className="hero__l1">인스타는 구경하는 곳,</span>
            <span className="hero__l2">
              <BlurIn text="홈페이지" className="bi--hero" hover="weight" />는{" "}
              <BlurIn text="결정" className="bi--hero" from={6} hover="weight" />하는 곳입니다.
            </span>
          </h1>
          <p className="hero__sub measure">
            구경하던 손님이 마음을 정하는 공간,
            <br className="br-pc" /> 피드너머가 만들어 드립니다.
          </p>
          <div className="hero__cta">
            <Link href="/contact" className="btn">
              내 브랜드 상담하기
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 공감 + 3. 전환 */}
      <FeedScene />

      {/* 4. 해결 */}
      <section className="section" aria-labelledby="solution-title" data-step="1" data-step-label="해결">
        <div className="container">
          <h2 id="solution-title" className="h-section title-reveal" data-reveal>
            인스타를 그만두라는 말이 아닙니다.
          </h2>
          <div className="duo" data-reveal="play">
            <div className="duo__cell duo__cell--insta">
              <span className="duo__skin" aria-hidden="true" />
              <div className="duo__body">
                <p className="duo__label">인스타</p>
                <p style={{ marginTop: 8 }}>손님을 데려오고,</p>
              </div>
            </div>
            <div className="duo__cell duo__cell--home">
              <span className="duo__skin" aria-hidden="true" />
              <p className="duo__label">
                <BlurIn text="홈페이지" className="bi--duo" />
              </p>
              <p style={{ marginTop: 8 }}>
                <mark className="hl hl--duo">그 손님을 맞이합니다.</mark>
              </p>
              <div className="stack measure" style={{ marginTop: 32 }}>
                <p>
                  이야기를 읽고, 가격을 보고, 바로 신청하는 곳.
                  <br className="br-pc" /> 옆에서 시선을 뺏는 게시물은 없습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2부. 그 결정을 이렇게 돕습니다 */}

      {/* 5. 여는 글 — 02 홈페이지 방향성 */}
      <section className="prelude bg-pale" aria-labelledby="prelude-title" data-step="2" data-step-label="여는 글">
        <div className="container">
          <h2 id="prelude-title" className="prelude__voice" data-reveal="play">
            <span className="faint">&ldquo;할까, 말까.&rdquo;</span>
            <br />그 망설임이 <span className="decide">&ldquo;여기로 해야지&rdquo;</span>가 되도록.
          </h2>
          <div className="stack measure" style={{ marginTop: 40 }}>
            <p>
              사장님의 손님은 이미 관심이 있습니다.
              <br className="br-pc" /> 다만 아직, 확신이 없을 뿐입니다.
            </p>
            <p>
              피드너머는 그 <WeightWave text="마음이 녹는 순간" variant="strong" />을 만듭니다.
            </p>
          </div>
        </div>
      </section>

      {/* 6~8. 질문과 대답: 쌓이는 카드 */}
      <QaStack />

      {/* 추가 A. 만든 홈페이지 — 03 홈페이지 결과물 */}
      <section className="section" aria-labelledby="work-title" data-step="3" data-step-label="만든 홈페이지">
        <div className="container">
          <h2 id="work-title" className="h-section title-reveal" data-reveal>
            말한 대로 만들었습니다.
            <br className="br-pc" /> 직접 눌러 보세요.
          </h2>
          <p className="measure" style={{ marginTop: 24 }}>
            가상의 브랜드로 만든 샘플입니다. 소개를 읽고, 클래스를 고르고, 신청하는 길을 손님처럼 따라가 보세요.
          </p>
          <div className="samples">
            {samples.map((s, i) => (
              <div key={s.id} className="sample-item" data-reveal style={{ animationDelay: `${i * 120}ms` }}>
                <SampleFrame sample={s}>
                <div className="sample-meta">
                  <p>
                    <span className="sample-name">{s.name}</span>
                    <span className="sample-kind">{s.kind}</span>
                    <span className="sample-open" aria-hidden="true">
                      사이트 열기 <span className="btn-arrow">→</span>
                    </span>
                  </p>
                  <span className="sample-tag">가상 브랜드 샘플</span>
                </div>
                </SampleFrame>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 40 }}>
            <Link href="/work" className="link">
              만든 홈페이지 모두 보기
            </Link>
          </p>
        </div>
      </section>

      {/* 추가 B. 제작 범위와 가격 — 04 홈페이지 상품구성 */}
      <section className="section bg-pale price-section" aria-labelledby="price-title" data-step="4" data-step-label="제작 범위와 가격">
        <div className="container">
          <h2 id="price-title" className="h-section title-reveal" data-reveal>
            지금 필요한 만큼만 만듭니다.
          </h2>
          <ScopePreview />
        </div>
      </section>

      {/* 9. 닫는 글 — 05 마무리 */}
      <Closing />
    </div>
  );
}
