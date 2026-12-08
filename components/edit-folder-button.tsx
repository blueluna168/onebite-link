"use client";

import { useState } from "react";
import type { Folder } from "@/lib/types";
import EditFolderModal from "./edit-folder-modal";

type EditFolderButtonProps = {
  folder: Folder;
};

export default function EditFolderButton({ folder }: EditFolderButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`${folder.name} 폴더 이름 수정`}
        onClick={() => setOpen(true)}
        className="folder-action flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-[var(--text-sub)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-[17px]"
        >
          <path d="M13.2 3.6a1.7 1.7 0 0 1 2.4 0l.8.8a1.7 1.7 0 0 1 0 2.4L7.5 15.7l-4 .8.8-4z" />
          <path d="M11.6 5.2l3.2 3.2" />
        </svg>
      </button>
      {/* 열 때마다 새로 마운트해서 입력값과 오류 상태를 초기화한다. */}
      {open && (
        <EditFolderModal folder={folder} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
