import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "개인정보처리방침, 피드너머",
  description: "상담 신청서로 받은 정보를 어떻게 처리하는지 안내합니다.",
};

/* 공개 전에 현재 규정에 맞는지 확인이 필요합니다(설계서 '공개 전 확인'). */
export default function PrivacyPage() {
  return (
    <section className="page-intro" style={{ paddingBottom: "var(--section-y)" }}>
      <div className="container legal measure">
        <h1 className="h-section">개인정보처리방침</h1>
        <p className="muted small" style={{ marginTop: 12 }}>
          시행일: [시행일]
        </p>
        <p>
          {site.business.name}(이하 &lsquo;피드너머&rsquo;)는 상담 신청서로 받은 개인정보를 상담 목적에만 쓰고, 필요한 기간이 지나면 지웁니다.
        </p>

        <h2>1. 모으는 항목</h2>
        <ul>
          <li>필수: 이름 또는 상호, 연락받을 방법과 연락처(카카오톡 아이디, 전화번호, 이메일 중 하나)</li>
          <li>선택: 인스타 주소, 하고 싶은 일, 손님이 자주 망설이는 점</li>
          <li>자동으로 남는 정보: 신청 시각, 신청한 페이지 주소</li>
        </ul>

        <h2>2. 쓰는 목적</h2>
        <p>상담 신청 확인, 고르신 방법으로 연락, 상담 준비에만 씁니다. 광고나 홍보 연락에는 쓰지 않습니다.</p>

        <h2>3. 보관 기간</h2>
        <p>{site.privacyRetention} 동안 보관하고, 그 뒤 바로 지웁니다. 지워 달라고 요청하시면 그 즉시 지웁니다.</p>

        <h2>4. 맡기는 곳</h2>
        <p>신청 내용은 아래 서비스에 저장됩니다. 다른 곳에 제공하지 않습니다.</p>
        <ul>
          <li>Supabase Inc. — 신청 내용 저장</li>
          <li>Vercel Inc. — 홈페이지 운영</li>
        </ul>

        <h2>5. 동의를 거부할 권리</h2>
        <p>개인정보 수집에 동의하지 않을 수 있습니다. 이 경우 신청서로는 상담을 받을 수 없지만, 인스타 메시지나 카카오톡 채널로 문의하실 수 있습니다.</p>

        <h2>6. 열람, 정정, 삭제 요청</h2>
        <p>
          내 정보를 보거나 고치거나 지우고 싶으시면 {site.email} 또는 {site.phone}로 알려 주세요. 바로 처리하고 결과를 알려 드립니다.
        </p>

        <h2>7. 개인정보 보호책임자</h2>
        <p>{site.privacyOfficer}</p>
      </div>
    </section>
  );
}
