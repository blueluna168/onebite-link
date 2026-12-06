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
      className="flex max-w-md flex-col gap-5"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="url" className="text-sm font-medium">
          링크
        </label>
        <input
          id="url"
          name="url"
          type="url"
          required
          placeholder="https://example.com"
          className="h-10 w-full rounded-md border border-zinc-300 bg-background px-3 text-sm placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-foreground dark:border-zinc-700"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="folderId" className="text-sm font-medium">
          폴더
        </label>
        <FolderSelect id="folderId" name="folderId" folders={folders} />
      </div>
      <button
        type="submit"
        className="h-10 self-start rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        저장
      </button>
    </form>
  );
}
