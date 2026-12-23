import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { RevealObserver } from "@/components/RevealObserver";
import { site } from "@/content/site";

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
        {/* 스크립트가 켜진 경우에만 나타나기 효과를 위해 미리 숨깁니다 */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add(\"js\")" }} />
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
