import Link from "next/link";
import { site } from "@/content/site";
import { LogoMark } from "./LogoMark";

export function Footer() {
  const b = site.business;
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-mark" data-reveal="play">
            <LogoMark size={48} />
          </div>
          <p className="footer-title">
            {site.name} · {site.tagline}
          </p>
          <p>
            상호 {b.name} · 대표 {b.owner}
            <br />
            사업자등록번호 {b.registrationNumber}
            <br />
            통신판매업 신고 {b.mailOrderNumber}
            <br />
            {b.address}
          </p>
        </div>
        <div>
          <p className="footer-title">연락처</p>
          <ul className="footer-list">
            <li>
              인스타{" "}
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                {site.instagram.handle}
                <span className="sr-only"> (새 탭)</span>
              </a>
            </li>
            {site.kakaoChannelUrl && (
              <li>
                카카오톡{" "}
                <a href={site.kakaoChannelUrl} target="_blank" rel="noopener noreferrer">
                  채널로 문의하기<span className="sr-only"> (새 탭)</span>
                </a>
              </li>
            )}
            <li>전화 {site.phone}</li>
            <li>이메일 {site.email}</li>
          </ul>
        </div>
        <div>
          <p className="footer-title">안내</p>
          <div className="footer-links">
            <Link href="/contact">상담 신청</Link>
            <Link href="/privacy">
              <strong>개인정보처리방침</strong>
            </Link>
          </div>
          <p style={{ marginTop: 16 }}>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
