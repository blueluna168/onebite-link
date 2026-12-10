"use client";

import { useFormStatus } from "react-dom";
import { signOut } from "@/lib/auth-actions";

export default function LogoutButton() {
  return (
    <form action={signOut}>
      <SubmitButton />
    </form>
  );
}

// useFormStatus는 form 안쪽 컴포넌트에서만 진행 상태를 알 수 있어 따로 나눈다
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="nav-item flex w-full cursor-pointer items-center rounded-[12px] px-3 py-2.5 text-left text-[16px] leading-[1.4] text-[var(--text-sub)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed"
    >
      {pending ? "로그아웃하는 중…" : "로그아웃"}
    </button>
  );
}
