import type { Metadata } from "next";
import AuthInput from "@/components/auth-input";
import AuthLayout from "@/components/auth-layout";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <AuthLayout
      footerText="아직 계정이 없나요?"
      footerLinkLabel="회원가입"
      footerHref="/signup"
    >
      {/* 로그인 기능은 아직 없다. 연결할 때 form action과 type="submit" 버튼으로 바꾼다. */}
      <form className="flex flex-col gap-6">
        <AuthInput
          id="email"
          label="이메일"
          type="email"
          placeholder="example@email.com"
          autoComplete="email"
        />
        <AuthInput
          id="password"
          label="비밀번호"
          type="password"
          placeholder="비밀번호를 입력하세요"
          autoComplete="current-password"
        />
        <button
          type="button"
          className="btn-primary w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          로그인
        </button>
      </form>
    </AuthLayout>
  );
}
