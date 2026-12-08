"use client";

import { useActionState } from "react";
import { updateLink, type EditLinkState } from "@/lib/actions";
import type { Folder, LinkItem } from "@/lib/types";
import FolderSelect from "./folder-select";
import Modal from "./modal";

type EditLinkModalProps = {
  link: LinkItem;
  folders: Folder[];
  onClose: () => void;
};

const initialState: EditLinkState = { ok: false };

const FIELD =
  "w-full rounded-[12px] bg-[var(--input-bg)] px-4 py-[14px] text-[17px] leading-[1.4] outline-none transition-[background-color,box-shadow] duration-200 ease-in-out placeholder:text-[var(--placeholder)] focus:bg-[var(--card)] focus:shadow-[0_0_0_2px_var(--accent)]";
const LABEL = "text-[14px] font-bold leading-[1.4]";

export default function EditLinkModal({
  link,
  folders,
  onClose,
}: EditLinkModalProps) {
  const [state, formAction, pending] = useActionState(
    async (_prev: EditLinkState, formData: FormData) => {
      const result = await updateLink(link.id, formData);
      if (result.ok) onClose();
      return result;
    },
    initialState,
  );

  // 폴더가 삭제되어 미지정 상태인 링크는 '미지정'이 선택된 채로 열린다.
  const currentFolderId = folders.some((f) => f.id === link.folderId)
    ? link.folderId
    : "";

  return (
    <Modal title="링크 수정" onClose={onClose}>
      <form action={formAction} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="edit-link-folder" className={LABEL}>
              폴더
            </label>
            <FolderSelect
              id="edit-link-folder"
              name="folderId"
              folders={folders}
              defaultValue={currentFolderId}
              allowUnassigned
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="edit-link-title" className={LABEL}>
              제목
            </label>
            <input
              id="edit-link-title"
              name="title"
              type="text"
              required
              maxLength={200}
              autoComplete="off"
              defaultValue={link.title}
              className={FIELD}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="edit-link-description" className={LABEL}>
              설명
            </label>
            <textarea
              id="edit-link-description"
              name="description"
              rows={3}
              maxLength={500}
              defaultValue={link.description}
              className={`${FIELD} resize-none`}
            />
          </div>
          {state.error && (
            <p
              role="alert"
              className="text-[14px] leading-[1.4] text-[var(--error)]"
            >
              {state.error}
            </p>
          )}
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary flex-1 cursor-pointer rounded-[12px] bg-[var(--accent-soft)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-[var(--accent)]"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={pending}
            className="btn-primary flex-1 cursor-pointer rounded-[12px] bg-[var(--accent)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white disabled:cursor-not-allowed disabled:bg-[var(--disabled)] disabled:text-[var(--text-sub)]"
          >
            {pending ? "저장 중…" : "저장"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
