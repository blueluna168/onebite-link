import type { Metadata } from "next";
import { Suspense } from "react";
import AuthLayout from "@/components/auth-layout";
import ForgotPasswordForm from "@/components/forgot-password-form";

export const metadata: Metadata = {
  title: "비밀번호 찾기",
  description: "가입한 이메일로 비밀번호 재설정 링크를 받습니다.",
};

// 메일 속 재설정 링크가 만료되었으면 /auth/callback 이 ?error=link 를 붙여 이리로 보낸다.
const LINK_ERROR_MESSAGE =
  "재설정 링크가 만료되었거나 올바르지 않습니다. 다시 요청해 주세요.";

export default function ForgotPasswordPage({
  searchParams,
}: PageProps<"/forgot-password">) {
  return (
    <AuthLayout
      footerText="비밀번호가 생각났나요?"
      footerLinkLabel="로그인"
      footerHref="/login"
    >
      {/* 주소의 ?error 는 요청마다 달라서, 폼은 그 값을 읽은 뒤 이어서 그린다 */}
      <Suspense fallback={<ForgotPasswordForm />}>
        {searchParams.then(({ error }) => (
          <ForgotPasswordForm
            initialError={error === "link" ? LINK_ERROR_MESSAGE : undefined}
          />
        ))}
      </Suspense>
    </AuthLayout>
  );
}
