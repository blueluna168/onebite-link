"use client";

import { useState } from "react";
import type { Folder, LinkItem } from "@/lib/types";
import EditLinkModal from "./edit-link-modal";
import PencilIcon from "./pencil-icon";

type EditLinkButtonProps = {
  link: LinkItem;
  folders: Folder[];
};

export default function EditLinkButton({ link, folders }: EditLinkButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`${link.title} 링크 수정`}
        onClick={() => setOpen(true)}
        // 썸네일 위에서도 보이도록 흰 원 배경과 그림자를 준다.
        className="link-action flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--card)] text-[var(--text-sub)] shadow-[0_2px_8px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <PencilIcon className="size-[18px]" />
      </button>
      {/* 열 때마다 새로 마운트해서 입력값과 오류 상태를 초기화한다. */}
      {open && (
        <EditLinkModal
          link={link}
          folders={folders}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
