import Link from "next/link";

/** 하위 페이지는 모두 상담 신청 버튼으로 끝납니다. */
export function PageEnd({ title = "이제 사장님 이야기를 들려주세요.", note }: { title?: string; note?: string }) {
  return (
    <section className="page-end">
      <div className="container">
        <h2 className="h-section title-reveal" data-reveal>
          {title}
        </h2>
        {note && (
          <p className="measure muted" style={{ marginTop: 16 }}>
            {note}
          </p>
        )}
        <div style={{ marginTop: 32 }}>
          <Link href="/contact" className="btn">
            상담하기
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
