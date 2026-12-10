"use client";

import { useCallback, useEffect, useState } from "react";

type ToastProps = {
  message: string;
  onClose: () => void;
  // 이 시간이 지나면 저절로 사라진다 (ms)
  duration?: number;
};

// 화면 상단 가운데에 잠깐 떴다가 사라지는 오류 알림
export default function Toast({ message, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      role="alert"
      className="toast fixed top-4 left-1/2 z-50 flex w-[calc(100%-40px)] max-w-[400px] items-center gap-2 rounded-[12px] bg-[var(--text)] px-4 py-[14px] text-[15px] leading-[1.4] text-white shadow-[var(--shadow-card-hover)]"
    >
      <span
        aria-hidden
        className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--error)] text-[13px] font-bold"
      >
        !
      </span>
      {message}
    </div>
  );
}

// 폼에서 토스트를 띄우고 닫는 상태를 한곳에서 다룬다.
// 같은 문구가 연달아 나와도 토스트가 새로 뜨도록 id를 함께 둔다.
export function useToast(initialMessage?: string) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(
    initialMessage ? { id: 1, message: initialMessage } : null,
  );

  const showToast = useCallback(
    (message: string) =>
      setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message })),
    [],
  );
  const closeToast = useCallback(() => setToast(null), []);

  const toastElement = toast && (
    <Toast key={toast.id} message={toast.message} onClose={closeToast} />
  );

  return { showToast, toastElement };
}
