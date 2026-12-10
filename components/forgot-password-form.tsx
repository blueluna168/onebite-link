"use client";

import { useRef, useState, useTransition } from "react";
import { INVALID_EMAIL_MESSAGE, isValidEmail } from "@/lib/auth";
import { requestPasswordReset } from "@/lib/auth-actions";
import AuthInput from "./auth-input";
import { useToast } from "./toast";

type ForgotPasswordFormProps = {
  // 재설정 링크가 만료되어 돌아왔을 때 처음부터 보여 줄 오류
  initialError?: string;
};

export default function ForgotPasswordForm({
  initialError,
}: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");
  // 메일을 보낸 주소. 있으면 안내 문구를 보여 준다.
  const [sentTo, setSentTo] = useState<string | null>(null);
  const { showToast, toastElement } = useToast(initialError);
  const [pending, startTransition] = useTransition();
  // pending은 다시 그려진 뒤에야 반영되므로, 그 사이의 두 번째 제출(Enter 연타)은 ref로 막는다
  const submittingRef = useRef(false);

  const filled = email.trim() !== "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!filled || submittingRef.current) return;

    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      showToast(INVALID_EMAIL_MESSAGE);
      return;
    }

    const formData = new FormData(event.currentTarget);
    submittingRef.current = true;
    startTransition(async () => {
      try {
        const result = await requestPasswordReset(formData);
        if (result.error) showToast(result.error);
        else setSentTo(trimmed);
      } finally {
        submittingRef.current = false;
      }
    });
  };

  return (
    <>
      {toastElement}
      <div className="flex flex-col gap-1">
        <h2 className="text-[20px] font-bold leading-[1.4]">비밀번호 찾기</h2>
        <p className="text-[14px] leading-[1.4] text-[var(--text-sub)]">
          가입한 이메일을 입력하면 비밀번호를 다시 설정할 수 있는 링크를
          보내 드려요.
        </p>
      </div>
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
        {sentTo && (
          <p
            role="status"
            className="rounded-[12px] bg-[var(--accent-soft)] px-4 py-3 text-[14px] leading-[1.4] text-[var(--text)]"
          >
            <strong className="font-bold">{sentTo}</strong>(으)로 비밀번호 재설정
            링크를 보냈어요. 메일함을 확인해 주세요. 메일이 보이지 않으면 스팸함도
            확인해 주세요.
          </p>
        )}
        <button
          type="submit"
          disabled={!filled || pending}
          className="btn-primary w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:bg-[var(--disabled)] disabled:text-[var(--text-sub)]"
        >
          {pending
            ? "보내는 중…"
            : sentTo
              ? "링크 다시 보내기"
              : "비밀번호 초기화 링크 발송"}
        </button>
      </form>
    </>
  );
}
