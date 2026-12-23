/** 하위 페이지 첫머리: 손님의 질문 한 줄(흐린 회색 부리체)로 시작합니다. */
export function PageIntro({
  question,
  title,
  children,
}: {
  question: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="voice-q">&ldquo;{question}&rdquo;</p>
        <h1 className="h-section title-reveal" data-reveal>
          {title}
        </h1>
        {children && (
          <div className="stack measure" style={{ marginTop: 24 }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
