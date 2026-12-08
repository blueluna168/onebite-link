"use client";

import { useState } from "react";
import type { Folder } from "@/lib/types";
import EditFolderModal from "./edit-folder-modal";
import PencilIcon from "./pencil-icon";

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
        <PencilIcon className="size-[17px]" />
      </button>
      {/* 열 때마다 새로 마운트해서 입력값과 오류 상태를 초기화한다. */}
      {open && (
        <EditFolderModal folder={folder} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
