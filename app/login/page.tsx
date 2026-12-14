import type { Metadata } from "next";
import { Suspense } from "react";
import AuthLayout from "@/components/auth-layout";
import LoginForm from "@/components/login-form";

export const metadata: Metadata = {
  title: "로그인",
  description: "한입 링크에 로그인하고 저장한 링크를 확인하세요.",
};

// 카카오 로그인에 실패하면 /auth/callback 이 ?error=oauth 를 붙여 이리로 보낸다.
const OAUTH_ERROR_MESSAGE =
  "카카오 로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.";

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthLayout
      footerText="아직 계정이 없나요?"
      footerLinkLabel="회원가입"
      footerHref="/signup"
      extraLink={{ label: "비밀번호를 잊으셨나요?", href: "/forgot-password" }}
    >
      {/* 주소의 ?error 는 요청마다 달라서, 폼은 그 값을 읽은 뒤 이어서 그린다 */}
      <Suspense fallback={<LoginForm />}>
        {searchParams.then(({ error }) => (
          <LoginForm
            initialError={error === "oauth" ? OAUTH_ERROR_MESSAGE : undefined}
          />
        ))}
      </Suspense>
    </AuthLayout>
  );
}
