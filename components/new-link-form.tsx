"use client";

import type { Folder } from "@/lib/types";
import FolderSelect from "./folder-select";

type NewLinkFormProps = {
  folders: Folder[];
};

export default function NewLinkForm({ folders }: NewLinkFormProps) {
  return (
    <form
      // 저장 기능은 아직 없다. 제출 시 페이지가 새로고침되지 않게만 막는다.
      onSubmit={(event) => event.preventDefault()}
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
      <button
        type="submit"
        className="btn-primary w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-5 py-[14px] text-[17px] font-bold leading-[1.4] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        저장
      </button>
    </form>
  );
}
