"use client";

import { useActionState } from "react";
import { createFolder, type CreateFolderState } from "@/lib/actions";
import Modal from "./modal";

type NewFolderModalProps = {
  onClose: () => void;
};

const initialState: CreateFolderState = { ok: false };

export default function NewFolderModal({ onClose }: NewFolderModalProps) {
  const [state, formAction, pending] = useActionState(
    async (_prev: CreateFolderState, formData: FormData) => {
      const result = await createFolder(formData);
      if (result.ok) onClose();
      return result;
    },
    initialState,
  );

  return (
    <Modal title="새 폴더" onClose={onClose}>
      <form action={formAction} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="folder-name"
            className="text-[14px] font-bold leading-[1.4]"
          >
            폴더 이름
          </label>
          <input
            id="folder-name"
            name="name"
            type="text"
            required
            maxLength={20}
            autoFocus
            autoComplete="off"
            placeholder="예: 여행"
            aria-invalid={state.error ? true : undefined}
            aria-describedby={state.error ? "folder-name-error" : undefined}
            className={`w-full rounded-[12px] bg-[var(--input-bg)] px-4 py-[14px] text-[17px] leading-[1.4] outline-none transition-[background-color,box-shadow] duration-200 ease-in-out placeholder:text-[var(--placeholder)] focus:bg-[var(--card)] ${
              state.error
                ? "shadow-[0_0_0_2px_var(--error)]"
                : "focus:shadow-[0_0_0_2px_var(--accent)]"
            }`}
          />
          {state.error && (
            <p
              id="folder-name-error"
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
