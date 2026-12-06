import type { Folder } from "@/lib/types";

type FolderSelectProps = {
  id: string;
  name: string;
  folders: Folder[];
};

export default function FolderSelect({ id, name, folders }: FolderSelectProps) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        required
        defaultValue=""
        className="w-full appearance-none rounded-[12px] bg-[var(--input-bg)] py-[14px] pr-11 pl-4 text-[17px] leading-[1.4] outline-none transition-[background-color,box-shadow] duration-200 ease-in-out focus:bg-[var(--card)] focus:shadow-[0_0_0_2px_var(--accent)]"
      >
        <option value="" disabled>
          폴더를 선택하세요
        </option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-[var(--text-sub)]"
      >
        <path d="M5 7.5l5 5 5-5" />
      </svg>
    </div>
  );
}
