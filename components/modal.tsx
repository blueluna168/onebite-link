"use client";

import { useEffect, useId, useRef } from "react";

type ModalProps = {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // 네이티브 dialog의 모달 모드: 화면 가운데 배치, Esc 닫기, 포커스 가두기를 브라우저가 처리한다.
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        // 모달 바깥(배경)을 누르면 닫는다.
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-40px)] max-w-[400px] rounded-[16px] bg-[var(--card)] p-0 text-[var(--text)] shadow-[0_8px_32px_rgba(0,0,0,0.16)] backdrop:bg-black/40"
    >
      <div className="flex flex-col gap-6 p-5">
        <h2 id={titleId} className="text-[20px] font-bold leading-[1.4]">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
