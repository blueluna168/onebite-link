"use client";

import { useActionState, useId } from "react";
import type { FolderFormState } from "@/lib/actions";

type FolderNameFormProps = {
  // 수정할 때는 현재 폴더 이름, 새로 만들 때는 비워 둔다.
  defaultValue?: string;
  submit: (formData: FormData) => Promise<FolderFormState>;
  onClose: () => void;
};

const initialState: FolderFormState = { ok: false };

export default function FolderNameForm({
  defaultValue = "",
  submit,
  onClose,
}: FolderNameFormProps) {
  const inputId = useId();
  const errorId = useId();

  const [state, formAction, pending] = useActionState(
    async (_prev: FolderFormState, formData: FormData) => {
      const result = await submit(formData);
      if (result.ok) onClose();
      return result;
    },
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor={inputId} className="text-[14px] font-bold leading-[1.4]">
          폴더 이름
        </label>
        <input
          id={inputId}
          name="name"
          type="text"
          required
          maxLength={20}
          autoFocus
          autoComplete="off"
          defaultValue={defaultValue}
          placeholder="예: 여행"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? errorId : undefined}
          className={`w-full rounded-[12px] bg-[var(--input-bg)] px-4 py-[14px] text-[17px] leading-[1.4] outline-none transition-[background-color,box-shadow] duration-200 ease-in-out placeholder:text-[var(--placeholder)] focus:bg-[var(--card)] ${
            state.error
              ? "shadow-[0_0_0_2px_var(--error)]"
              : "focus:shadow-[0_0_0_2px_var(--accent)]"
          }`}
        />
        {state.error && (
          <p
            id={errorId}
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
  );
}
