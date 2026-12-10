import type { Metadata } from "next";
import AuthLayout from "@/components/auth-layout";
import SignupForm from "@/components/signup-form";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
  return (
    <AuthLayout
      footerText="이미 계정이 있나요?"
      footerLinkLabel="로그인"
      footerHref="/login"
    >
      <SignupForm />
    </AuthLayout>
  );
}
