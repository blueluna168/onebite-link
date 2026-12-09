"use client";

import { useActionState, useRef } from "react";
import { createLink, type LinkFormState } from "@/lib/actions";
import type { Folder } from "@/lib/types";
import FolderSelect from "./folder-select";

type NewLinkFormProps = {
  folders: Folder[];
};

const initialState: LinkFormState = {};

export default function NewLinkForm({ folders }: NewLinkFormProps) {
  // 저장에 성공하면 서버에서 해당 폴더 페이지로 이동시킨다.
  // 요청이 진행 중인지 기억한다. pending은 다시 그려진 뒤에야 버튼에 반영되므로,
  // 그 사이에 들어온 두 번째 제출까지 막으려면 즉시 바뀌는 ref가 필요하다.
  const submittingRef = useRef(false);

  const [state, formAction, pending] = useActionState(
    async (_prev: LinkFormState, formData: FormData) => {
      try {
        return await createLink(formData);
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
      className="card flex flex-col gap-6 rounded-[16px] bg-[var(--card)] p-5"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="url" className="text-[14px] font-bold leading-[1.4]">
          링크
        </label>
        <input
          id="url"
          name="url"
          type="url"
          required
          placeholder="https://example.com"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "new-link-error" : undefined}
          className="w-full rounded-[12px] bg-[var(--input-bg)] px-4 py-[14px] text-[17px] leading-[1.4] outline-none transition-[background-color,box-shadow] duration-200 ease-in-out placeholder:text-[var(--placeholder)] focus:bg-[var(--card)] focus:shadow-[0_0_0_2px_var(--accent)]"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="folderId"
          className="text-[14px] font-bold leading-[1.4]"
        >
          폴더
        </label>
        <FolderSelect id="folderId" name="folderId" folders={folders} />
      </div>
      {state.error && (
        <p
          id="new-link-error"
          role="alert"
          className="text-[14px] leading-[1.4] text-[var(--error)]"
        >
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn-primary w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:bg-[var(--disabled)] disabled:text-[var(--text-sub)]"
      >
        {pending ? "링크 정보를 가져오는 중…" : "저장"}
      </button>
    </form>
  );
}
