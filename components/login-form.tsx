"use client";

import { useRef, useState, useTransition } from "react";
import { signIn } from "@/lib/auth-actions";
import AuthInput from "./auth-input";
import KakaoLoginButton from "./kakao-login-button";
import { useToast } from "./toast";

type LoginFormProps = {
  // 카카오 로그인에 실패해 돌아왔을 때 처음부터 보여 줄 오류
  initialError?: string;
};

export default function LoginForm({ initialError }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { showToast, toastElement } = useToast(initialError);
  const [pending, startTransition] = useTransition();
  // pending은 다시 그려진 뒤에야 반영되므로, 그 사이의 두 번째 제출(Enter 연타)은 ref로 막는다
  const submittingRef = useRef(false);

  const allFilled = email.trim() !== "" && password !== "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!allFilled || submittingRef.current) return;

    const formData = new FormData(event.currentTarget);
    submittingRef.current = true;
    startTransition(async () => {
      try {
        // 성공하면 서버에서 인덱스 페이지로 이동시키므로 여기로는 실패만 돌아온다
        const result = await signIn(formData);
        if (result.error) showToast(result.error);
      } finally {
        submittingRef.current = false;
      }
    });
  };

  return (
    <>
      {toastElement}
      {/* 브라우저 기본 검사 말풍선 대신 한국어 토스트로 알린다 */}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        <AuthInput
          id="email"
          label="이메일"
          type="email"
          placeholder="example@email.com"
          autoComplete="email"
          value={email}
          onChange={setEmail}
        />
        <AuthInput
          id="password"
          label="비밀번호"
          type="password"
          placeholder="비밀번호를 입력하세요"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
        />
        <div className="flex flex-col gap-3">
          <button
            type="submit"
            disabled={!allFilled || pending}
            className="btn-primary w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:bg-[var(--disabled)] disabled:text-[var(--text-sub)]"
          >
            {pending ? "로그인하는 중…" : "로그인"}
          </button>
          <KakaoLoginButton onError={showToast} disabled={pending} />
        </div>
      </form>
    </>
  );
}
