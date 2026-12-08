"use client";

import { useState } from "react";
import type { Folder } from "@/lib/types";
import DeleteFolderModal from "./delete-folder-modal";
import TrashIcon from "./trash-icon";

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
        <TrashIcon className="size-[17px]" />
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
