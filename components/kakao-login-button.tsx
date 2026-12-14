"use client";

import Image from "next/image";
import { useTransition } from "react";
import { signInWithKakao } from "@/lib/auth-actions";

type KakaoLoginButtonProps = {
  // 카카오 로그인을 시작하지 못했을 때 알릴 곳
  onError: (message: string) => void;
  // 이메일 로그인이 진행 중일 때 함께 막는다
  disabled?: boolean;
};

// 카카오 디자인 가이드의 완성형 버튼 이미지(public/kakao_login_large_wide.png)를 그대로 쓴다.
export default function KakaoLoginButton({
  onError,
  disabled,
}: KakaoLoginButtonProps) {
  const [pending, startTransition] = useTransition();

  const handleClick = () => {
    if (pending) return;
    startTransition(async () => {
      // 성공하면 서버에서 카카오 로그인 화면으로 이동시키므로 여기로는 실패만 돌아온다
      const result = await signInWithKakao();
      if (result.error) onError(result.error);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || pending}
      aria-busy={pending}
      className="btn-kakao block w-full cursor-pointer overflow-hidden rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Image
        src="/kakao_login_large_wide.png"
        alt="카카오 로그인"
        width={600}
        height={90}
        preload
        className="h-auto w-full"
      />
    </button>
  );
}
