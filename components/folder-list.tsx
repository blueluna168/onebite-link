import Link from "next/link";
import type { Folder } from "@/lib/types";

type FolderListProps = {
  folders: Folder[];
  counts: Record<string, number>;
  activeFolderId?: string;
};

export default function FolderList({
  folders,
  counts,
  activeFolderId,
}: FolderListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {folders.map((folder) => {
        const active = folder.id === activeFolderId;
        return (
          <li key={folder.id}>
            <Link
              href={`/folder/${folder.id}`}
              aria-current={active ? "page" : undefined}
              className={`nav-item flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[16px] leading-[1.4] ${
                active
                  ? "bg-[var(--accent-soft)] font-bold text-[var(--accent)]"
                  : "text-[var(--text-sub)]"
              }`}
            >
              <span className="truncate">{folder.name}</span>
              <span className="ml-2 text-[14px] tabular-nums">
                {counts[folder.id] ?? 0}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
