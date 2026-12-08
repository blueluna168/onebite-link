"use client";

import { useState, useTransition } from "react";
import { deleteFolder } from "@/lib/actions";
import { UNASSIGNED_LABEL, type Folder } from "@/lib/types";
import Modal from "./modal";

type DeleteFolderModalProps = {
  folder: Folder;
  // 지금 이 폴더의 페이지를 보고 있으면 삭제 후 인덱스로 이동한다.
  isCurrentPage: boolean;
  onClose: () => void;
};

export default function DeleteFolderModal({
  folder,
  isCurrentPage,
  onClose,
}: DeleteFolderModalProps) {
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function handleDelete() {
    setFailed(false);
    startTransition(async () => {
      try {
        await deleteFolder(folder.id, isCurrentPage);
        onClose();
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <Modal title="폴더 삭제" onClose={onClose}>
      <div className="flex flex-col gap-2">
        <p>
          <strong className="font-bold">{folder.name}</strong> 폴더를 정말
          삭제할까요?
        </p>
        <p className="text-[14px] leading-[1.4] text-[var(--text-sub)]">
          폴더에 담긴 링크는 삭제되지 않고 {UNASSIGNED_LABEL}으로 옮겨집니다.
        </p>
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
