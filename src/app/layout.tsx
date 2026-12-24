import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";
import "./home.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { RevealObserver } from "@/components/RevealObserver";
import { site } from "@/content/site";

const introScript = `(function(){var d=document.documentElement;d.classList.add("js");var seen=false;try{seen=sessionStorage.getItem("bf:intro")==="1"}catch(e){}var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(location.pathname==="/"&&!seen&&!reduce){d.classList.add("intro")}else{d.classList.add("hero-go")}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "피드너머, 공방과 작은 가게의 홈페이지 제작",
    template: "%s",
  },
  description: "인스타를 보고 온 손님이 마음을 정하는 공간을 만듭니다.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 첫 화면이 그려지기 전에 정함: js(나타나기 효과용), intro(메인 첫 방문 인트로, 방문 중 한 번, 동작 줄이기면 생략), hero-go(인트로 없이 히어로 등장) */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link rel="preconnect" href="https://hangeul.pstatic.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css"
        />
        <link rel="stylesheet" href="https://hangeul.pstatic.net/hangeul_static/css/maru-buri.css" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}
