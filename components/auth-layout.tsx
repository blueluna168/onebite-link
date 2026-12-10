import Link from "next/link";

type AuthLayoutProps = {
  children: React.ReactNode;
  // 카드 아래 안내 문구와 이동할 페이지 링크
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
  // 안내 문구 위에 따로 두는 링크 (예: 비밀번호 찾기)
  extraLink?: { label: string; href: string };
};

// 로그인·회원가입 화면 공통 틀: 헤더와 사이드바 없이 가운데에 카드 하나만 둔다.
export default function AuthLayout({
  children,
  footerText,
  footerLinkLabel,
  footerHref,
  extraLink,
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
        <div className="flex flex-col items-center gap-3 text-[14px] leading-[1.4]">
          {extraLink && (
            <Link
              href={extraLink.href}
              className="link-hover font-medium text-[var(--link-sub)]"
            >
              {extraLink.label}
            </Link>
          )}
          <p className="text-center text-[var(--text-sub)]">
            {footerText}{" "}
            <Link
              href={footerHref}
              className="link-hover font-bold text-[var(--accent)]"
            >
              {footerLinkLabel}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
