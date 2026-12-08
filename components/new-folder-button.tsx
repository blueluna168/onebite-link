"use client";

import { useState } from "react";
import NewFolderModal from "./new-folder-modal";

export default function NewFolderButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-secondary cursor-pointer rounded-[12px] bg-[var(--accent-soft)] px-4 py-2 text-[15px] font-bold leading-[1.4] text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        + 새 폴더
      </button>
      {/* 열 때마다 새로 마운트해서 입력값과 오류 상태를 초기화한다. */}
      {open && <NewFolderModal onClose={() => setOpen(false)} />}
    </>
  );
}
