"use client";

import { useRef, useState, useTransition } from "react";
import { validateNewPassword } from "@/lib/auth";
import { resetPassword } from "@/lib/auth-actions";
import AuthInput from "./auth-input";
import { useToast } from "./toast";

export default function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const { showToast, toastElement } = useToast();
  const [pending, startTransition] = useTransition();
  // pending은 다시 그려진 뒤에야 반영되므로, 그 사이의 두 번째 제출(Enter 연타)은 ref로 막는다
  const submittingRef = useRef(false);

  const allFilled = password !== "" && passwordConfirm !== "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!allFilled || submittingRef.current) return;

    const invalid = validateNewPassword(password, passwordConfirm);
    if (invalid) {
      showToast(invalid);
      return;
    }

    const formData = new FormData(event.currentTarget);
    submittingRef.current = true;
    startTransition(async () => {
      try {
        // 성공하면 서버에서 인덱스 페이지로 이동시키므로 여기로는 실패만 돌아온다
        const result = await resetPassword(formData);
        if (result.error) showToast(result.error);
      } finally {
        submittingRef.current = false;
      }
    });
  };

  return (
    <>
      {toastElement}
      <div className="flex flex-col gap-1">
        <h2 className="text-[20px] font-bold leading-[1.4]">
          비밀번호 재설정
        </h2>
        <p className="text-[14px] leading-[1.4] text-[var(--text-sub)]">
          새로 사용할 비밀번호를 입력해 주세요.
        </p>
      </div>
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        <AuthInput
          id="password"
          label="새 비밀번호"
          type="password"
          placeholder="영문, 숫자 포함 6자 이상"
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
        />
        <AuthInput
          id="passwordConfirm"
          label="새 비밀번호 확인"
          type="password"
          placeholder="비밀번호를 한 번 더 입력하세요"
          autoComplete="new-password"
          value={passwordConfirm}
          onChange={setPasswordConfirm}
        />
        <button
          type="submit"
          disabled={!allFilled || pending}
          className="btn-primary w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:bg-[var(--disabled)] disabled:text-[var(--text-sub)]"
        >
          {pending ? "변경하는 중…" : "비밀번호 변경"}
        </button>
      </form>
    </>
  );
}
