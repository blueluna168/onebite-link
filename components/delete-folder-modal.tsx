"use client";

import { deleteFolder } from "@/lib/actions";
import { UNASSIGNED_LABEL, type Folder } from "@/lib/types";
import ConfirmDeleteModal from "./confirm-delete-modal";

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
  return (
    <ConfirmDeleteModal
      title="폴더 삭제"
      onConfirm={() => deleteFolder(folder.id, isCurrentPage)}
      onClose={onClose}
    >
      <p>
        <strong className="font-bold">{folder.name}</strong> 폴더를 정말
        삭제할까요?
      </p>
      <p className="text-[14px] leading-[1.4] text-[var(--text-sub)]">
        폴더에 담긴 링크는 삭제되지 않고 {UNASSIGNED_LABEL}으로 옮겨집니다.
      </p>
    </ConfirmDeleteModal>
  );
}
