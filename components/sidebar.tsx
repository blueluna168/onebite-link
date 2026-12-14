import Link from "next/link";
import type { Folder } from "@/lib/types";
import FolderList from "./folder-list";
import LogoutButton from "./logout-button";

type SidebarProps = {
  folders: Folder[];
  counts: Record<string, number>;
  totalCount: number;
  unassignedCount: number;
  allActive?: boolean;
  activeFolderId?: string;
  unassignedActive?: boolean;
};

export default function Sidebar({
  folders,
  counts,
  totalCount,
  unassignedCount,
  allActive = false,
  activeFolderId,
  unassignedActive = false,
}: SidebarProps) {
  return (
    <aside className="card w-full shrink-0 rounded-[16px] bg-[var(--card)] p-2 sm:sticky sm:top-[92px] sm:w-[216px]">
      <nav aria-label="폴더" className="flex flex-col gap-3">
        <Link
          href="/"
          aria-current={allActive ? "page" : undefined}
          className={`nav-item flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[16px] leading-[1.4] ${
            allActive
              ? "bg-[var(--accent-soft)] font-bold text-[var(--accent)]"
              : "text-[var(--text-sub)]"
          }`}
        >
          <span>All</span>
          <span className="text-[14px] tabular-nums">{totalCount}</span>
        </Link>
        <div>
          <p className="px-3 pb-1 text-[14px] leading-[1.4] text-[var(--text-sub)]">
            폴더
          </p>
          <FolderList
            folders={folders}
            counts={counts}
            activeFolderId={activeFolderId}
            unassignedCount={unassignedCount}
            unassignedActive={unassignedActive}
          />
        </div>
      </nav>
      {/* 폴더 목록과 구분되도록 위에 옅은 선을 두고 맨 아래에 둔다 */}
      <div className="mt-3 border-t border-[rgba(0,0,0,0.06)] pt-2">
        <LogoutButton />
        {/* 로그아웃보다 덜 눈에 띄게 작은 회색 글씨로 둔다 */}
        <Link
          href="/privacy"
          className="nav-item flex rounded-[12px] px-3 py-2 text-[14px] leading-[1.4] text-[var(--text-sub)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          개인정보 처리방침
        </Link>
      </div>
    </aside>
  );
}
