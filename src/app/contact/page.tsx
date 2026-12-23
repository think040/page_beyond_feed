import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "상담 신청, 피드너머",
  description: "연락처만 남겨 주시면 함께 찾아보겠습니다.",
};

export default function ContactPage() {
  return (
    <section className="page-intro" style={{ paddingBottom: "var(--section-y)" }}>
      <div className="container">
        <h1 className="h-section">
          지금 사장님의 손님은,
          <br className="br-pc" /> 무엇을 망설이고 있을까요?
        </h1>
        <p className="measure" style={{ marginTop: 20 }}>
          답이 없어도 괜찮습니다. 연락처만 남겨 주시면 함께 찾아보겠습니다.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
