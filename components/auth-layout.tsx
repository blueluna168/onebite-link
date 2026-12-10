import Link from "next/link";

type AuthLayoutProps = {
  children: React.ReactNode;
  // 버튼 아래 안내 문구와 이동할 페이지 링크
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
};

// 로그인·회원가입 화면 공통 틀: 헤더와 사이드바 없이 가운데에 카드 하나만 둔다.
export default function AuthLayout({
  children,
  footerText,
  footerLinkLabel,
  footerHref,
}: AuthLayoutProps) {
  return (
    <main className="flex w-full flex-1 items-center justify-center px-5 py-9">
      <div className="flex w-full max-w-[400px] flex-col gap-6">
        <h1 className="text-center text-[26px] font-bold leading-[1.3] tracking-tight">
          한입 링크
        </h1>
        <div className="card flex flex-col gap-6 rounded-[16px] bg-[var(--card)] p-5">
          {children}
        </div>
        <p className="text-center text-[14px] leading-[1.4] text-[var(--text-sub)]">
          {footerText}{" "}
          <Link
            href={footerHref}
            className="link-hover font-bold text-[var(--accent)]"
          >
            {footerLinkLabel}
          </Link>
        </p>
      </div>
    </main>
  );
}
