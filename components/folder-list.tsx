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
    <ul className="flex flex-col gap-0.5">
      {folders.map((folder) => {
        const active = folder.id === activeFolderId;
        return (
          <li key={folder.id}>
            <Link
              href={`/folder/${folder.id}`}
              aria-current={active ? "page" : undefined}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-zinc-100 font-semibold dark:bg-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-foreground dark:text-zinc-400 dark:hover:bg-zinc-900"
              }`}
            >
              <span className="truncate">{folder.name}</span>
              <span className="ml-2 text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                {counts[folder.id] ?? 0}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
