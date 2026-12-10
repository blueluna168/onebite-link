import type { Metadata } from "next";
import AuthLayout from "@/components/auth-layout";
import LoginForm from "@/components/login-form";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <AuthLayout
      footerText="아직 계정이 없나요?"
      footerLinkLabel="회원가입"
      footerHref="/signup"
      extraLink={{ label: "비밀번호를 잊으셨나요?", href: "/forgot-password" }}
    >
      <LoginForm />
    </AuthLayout>
  );
}
