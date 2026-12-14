import type { Metadata } from "next";
import "./globals.css";

const SITE_NAME = "한입 링크";
const SITE_DESCRIPTION = "링크를 폴더별로 모아 두는 북마크 서비스";

// 오픈그래프 이미지처럼 절대 주소가 필요한 메타 태그의 기준 주소.
// 배포할 때는 SITE_URL에 실제 주소를 넣는다. (Vercel이면 프로덕션 도메인을 대신 쓴다.)
function getSiteUrl(): string {
  if (process.env.SITE_URL) return process.env.SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

// 모든 페이지의 기본 메타 태그. 페이지는 title·description만 정하면
// 오픈그래프·트위터 카드의 제목과 설명도 그 값으로 채워진다.
// 파비콘은 app/favicon.ico 파일을 Next.js가 자동으로 <link rel="icon">으로 넣는다.
export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "ko_KR",
    images: [
      {
        url: "/thumbnail.png",
        width: 2400,
        height: 1260,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
