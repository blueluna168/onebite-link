"use client";

import { useState, useTransition } from "react";
import Modal from "./modal";

type ConfirmDeleteModalProps = {
  title: string;
  // 무엇을 삭제하는지 묻는 본문
  children: React.ReactNode;
  // 실제 삭제를 수행한다. 실패하면 예외를 던진다.
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

export default function ConfirmDeleteModal({
  title,
  children,
  onConfirm,
  onClose,
}: ConfirmDeleteModalProps) {
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function handleDelete() {
    setFailed(false);
    startTransition(async () => {
      try {
        await onConfirm();
        onClose();
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <Modal title={title} onClose={onClose}>
      <div className="flex flex-col gap-2">
        {children}
        {failed && (
          <p
            role="alert"
            className="text-[14px] leading-[1.4] text-[var(--error)]"
          >
            삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.
          </p>
        )}
      </div>
      <div className="flex gap-3">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="btn-secondary flex-1 cursor-pointer rounded-[12px] bg-[var(--accent-soft)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-[var(--accent)]"
        >
          취소
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={handleDelete}
          className="btn-danger flex-1 cursor-pointer rounded-[12px] bg-[var(--error)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white disabled:cursor-not-allowed disabled:bg-[var(--disabled)] disabled:text-[var(--text-sub)]"
        >
          {pending ? "삭제 중…" : "삭제"}
        </button>
      </div>
    </Modal>
  );
}
