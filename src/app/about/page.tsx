import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "만드는 사람, 피드너머",
  description: "누가, 어떤 마음으로 만드는지 들려드립니다.",
};

/*
 * 1인칭 편지 초안입니다. 사장님의 말투와 실제 이야기로 고쳐 주세요.
 * 이 페이지에는 반응(움직임)을 넣지 않습니다. 조용히 읽히는 곳입니다.
 */
export default function AboutPage() {
  return (
    <>
      <PageIntro question="믿고 맡겨도 될까?" title="안녕하세요, 피드너머를 만드는 사람입니다." />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container work-item__grid">
          <div className="letter measure">
            <p>
              저는 오랫동안 혼자 게임을 만들었습니다. 밤새 만든 것을 세상에 내놓고, 아무도 모른 채 지나가는 것을 여러 번 보았습니다. 잘 만드는 것과 알리는 것은
              전혀 다른 일이라는 걸 그때 배웠습니다.
            </p>
            <p>
              그 뒤 물류 현장에서 일하며, 물건이 손님에게 닿기까지 얼마나 많은 길을 거치는지 보았습니다. 그리고 지금은 그 길의 첫 구간, 손님이 &ldquo;여기로 해야지&rdquo;
              하고 마음을 정하는 자리를 만듭니다.
            </p>
            <p>
              솔직히 말씀드리면, 저는 공방을 운영해 본 적이 없습니다. 그래서 짐작하지 않고 여쭤봅니다. 손님이 무엇을 자주 묻는지, 어디에서 망설이는지 사장님께 듣는 것부터
              시작합니다.
            </p>
            <p className="muted small">[이 편지는 초안입니다. 실제 이야기로 바꿔 주세요.]</p>
          </div>
          <div>
            <div className="photo-slot" role="img" aria-label="만드는 사람 사진 자리">
              작업하는 손 사진 자리
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="principles-title">
        <div className="container">
          <h2 id="principles-title" className="h-section" style={{ marginBottom: 24 }}>
            이렇게 일합니다
          </h2>
          <ol className="principles measure">
            <li>
              <h3>메시지 중심</h3>
              <p>화려한 화면보다 분명한 한마디를 먼저 찾습니다. 사진과 움직임은 그 말을 돕는 만큼만 씁니다.</p>
            </li>
            <li>
              <h3>공감의 위치</h3>
              <p>사장님의 자리가 아니라 손님의 자리에서 읽습니다. 손님이 묻지 않고 나가 버리는 걱정에 먼저 답합니다.</p>
            </li>
            <li>
              <h3>지속적인 성장</h3>
              <p>한 번 만들고 끝내지 않습니다. 소개로 시작해 신청과 판매가 필요해질 때 함께 넓혀 갑니다.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="page-end">
        <div className="container">
          <h2 className="h-section">사장님 이야기를 먼저 듣고 싶습니다.</h2>
          <div style={{ marginTop: 32 }}>
            <Link href="/contact" className="btn">
              상담하기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
