"use client";

import { deleteLink } from "@/lib/actions";
import type { LinkItem } from "@/lib/types";
import ConfirmDeleteModal from "./confirm-delete-modal";

type DeleteLinkModalProps = {
  link: LinkItem;
  onClose: () => void;
};

export default function DeleteLinkModal({ link, onClose }: DeleteLinkModalProps) {
  return (
    <ConfirmDeleteModal
      title="링크 삭제"
      onConfirm={() => deleteLink(link.id)}
      onClose={onClose}
    >
      <p>이 링크를 정말 삭제할까요?</p>
      <p className="line-clamp-2 break-all text-[14px] leading-[1.4] text-[var(--text-sub)]">
        {link.title}
      </p>
    </ConfirmDeleteModal>
  );
}
