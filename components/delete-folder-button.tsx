"use client";

import { useState } from "react";
import type { Folder } from "@/lib/types";
import DeleteFolderModal from "./delete-folder-modal";

type DeleteFolderButtonProps = {
  folder: Folder;
  isCurrentPage: boolean;
};

export default function DeleteFolderButton({
  folder,
  isCurrentPage,
}: DeleteFolderButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`${folder.name} 폴더 삭제`}
        onClick={() => setOpen(true)}
        className="folder-action folder-action-danger flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-[var(--text-sub)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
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
          <path d="M3.5 5.5h13" />
          <path d="M8 5.5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5" />
          <path d="M5 5.5l.7 10a1.5 1.5 0 0 0 1.5 1.4h5.6a1.5 1.5 0 0 0 1.5-1.4l.7-10" />
          <path d="M8.5 9v4.5M11.5 9v4.5" />
        </svg>
      </button>
      {open && (
        <DeleteFolderModal
          folder={folder}
          isCurrentPage={isCurrentPage}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
