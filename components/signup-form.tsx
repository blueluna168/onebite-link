"use client";

import { useCallback, useRef, useState, useTransition } from "react";
import { validateSignup } from "@/lib/auth";
import { signUp } from "@/lib/auth-actions";
import AuthInput from "./auth-input";
import Toast from "./toast";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  // 같은 문구가 연달아 나와도 토스트가 새로 뜨도록 id를 함께 둔다
  const [toast, setToast] = useState<{ id: number; message: string } | null>(
    null,
  );
  const [pending, startTransition] = useTransition();
  // pending은 다시 그려진 뒤에야 반영되므로, 그 사이의 두 번째 제출(Enter 연타)은 ref로 막는다
  const submittingRef = useRef(false);

  const allFilled = email.trim() !== "" && password !== "" && passwordConfirm !== "";

  const showToast = (message: string) =>
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message }));
  const closeToast = useCallback(() => setToast(null), []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!allFilled || submittingRef.current) return;

    const invalid = validateSignup(email.trim(), password, passwordConfirm);
    if (invalid) {
      showToast(invalid);
      return;
    }

    const formData = new FormData(event.currentTarget);
    submittingRef.current = true;
    startTransition(async () => {
      try {
        // 성공하면 서버에서 인덱스 페이지로 이동시키므로 여기로는 실패만 돌아온다
        const result = await signUp(formData);
        if (result.error) showToast(result.error);
      } finally {
        submittingRef.current = false;
      }
    });
  };

  return (
    <>
      {toast && (
        <Toast key={toast.id} message={toast.message} onClose={closeToast} />
      )}
      {/* 입력 검사는 위에서 직접 하고 한국어 토스트로 알린다 */}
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
          placeholder="영문, 숫자 포함 6자 이상"
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
        />
        <AuthInput
          id="passwordConfirm"
          label="비밀번호 확인"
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
          {pending ? "가입하는 중…" : "회원가입"}
        </button>
      </form>
    </>
  );
}
