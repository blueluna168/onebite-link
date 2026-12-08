import Link from "next/link";
import type { Folder } from "@/lib/types";
import DeleteFolderButton from "./delete-folder-button";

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
          <li key={folder.id} className="folder-row flex items-center gap-1">
            <Link
              href={`/folder/${folder.id}`}
              aria-current={active ? "page" : undefined}
              className={`nav-item flex min-w-0 flex-1 items-center justify-between rounded-[12px] px-3 py-2.5 text-[16px] leading-[1.4] ${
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
            <DeleteFolderButton folder={folder} isCurrentPage={active} />
          </li>
        );
      })}
    </ul>
  );
}
