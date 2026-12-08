"use client";

import { useState } from "react";
import type { LinkItem } from "@/lib/types";
import DeleteLinkModal from "./delete-link-modal";
import TrashIcon from "./trash-icon";

type DeleteLinkButtonProps = {
  link: LinkItem;
};

export default function DeleteLinkButton({ link }: DeleteLinkButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`${link.title} 링크 삭제`}
        onClick={() => setOpen(true)}
        // 썸네일 위에서도 보이도록 흰 원 배경과 그림자를 준다.
        className="link-action absolute top-3 right-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--card)] text-[var(--text-sub)] shadow-[0_2px_8px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <TrashIcon className="size-[18px]" />
      </button>
      {open && <DeleteLinkModal link={link} onClose={() => setOpen(false)} />}
    </>
  );
}
