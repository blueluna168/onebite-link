import type { Metadata } from "next";
import AuthLayout from "@/components/auth-layout";
import ResetPasswordForm from "@/components/reset-password-form";

export const metadata: Metadata = {
  title: "비밀번호 재설정",
  description: "새 비밀번호를 설정합니다.",
};

// 메일 속 재설정 링크(/auth/callback)를 거쳐 세션이 생긴 뒤에 오는 페이지.
// 세션 없이 들어오면 proxy가 비밀번호 찾기 페이지로 돌려보낸다.
export default function ResetPasswordPage() {
  return (
    <AuthLayout
      footerText="비밀번호를 바꾸지 않으려면"
      footerLinkLabel="로그인으로 돌아가기"
      footerHref="/login"
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}
