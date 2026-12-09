"use client";

import { useActionState, useId, useRef } from "react";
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

  // 요청이 진행 중인지 기억한다. pending은 다시 그려진 뒤에야 버튼에 반영되므로,
  // 그 사이에 들어온 두 번째 제출까지 막으려면 즉시 바뀌는 ref가 필요하다.
  const submittingRef = useRef(false);

  const [state, formAction, pending] = useActionState(
    async (_prev: FolderFormState, formData: FormData) => {
      try {
        const result = await submit(formData);
        if (result.ok) onClose();
        return result;
      } finally {
        submittingRef.current = false;
      }
    },
    initialState,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        // 이미 저장 중이면 다시 제출하지 않는다 (버튼 연타, Enter 반복 입력).
        if (submittingRef.current) {
          event.preventDefault();
          return;
        }
        submittingRef.current = true;
      }}
      className="flex flex-col gap-6"
    >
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
