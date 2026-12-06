import Link from "next/link";
import type { Folder } from "@/lib/types";
import FolderList from "./folder-list";

type SidebarProps = {
  folders: Folder[];
  counts: Record<string, number>;
  totalCount: number;
  allActive?: boolean;
  activeFolderId?: string;
};

export default function Sidebar({
  folders,
  counts,
  totalCount,
  allActive = false,
  activeFolderId,
}: SidebarProps) {
  return (
    <aside className="w-56 shrink-0 border-r border-zinc-200 p-3 dark:border-zinc-800">
      <nav aria-label="폴더" className="flex flex-col gap-3">
        <Link
          href="/"
          aria-current={allActive ? "page" : undefined}
          className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
            allActive
              ? "bg-zinc-100 font-semibold dark:bg-zinc-900"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-foreground dark:text-zinc-400 dark:hover:bg-zinc-900"
          }`}
        >
          <span>All</span>
          <span className="text-xs tabular-nums text-zinc-500">
            {totalCount}
          </span>
        </Link>
        <div>
          <p className="px-3 pb-1 text-xs font-medium text-zinc-400 dark:text-zinc-500">
            폴더
          </p>
          <FolderList
            folders={folders}
            counts={counts}
            activeFolderId={activeFolderId}
          />
        </div>
      </nav>
    </aside>
  );
}
