import Link from "next/link";
import { UNASSIGNED_LABEL, type Folder } from "@/lib/types";
import DeleteFolderButton from "./delete-folder-button";
import EditFolderButton from "./edit-folder-button";

type FolderListProps = {
  folders: Folder[];
  counts: Record<string, number>;
  activeFolderId?: string;
  unassignedCount: number;
  unassignedActive?: boolean;
};

const ROW_BASE =
  "nav-item flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[16px] leading-[1.4]";
const ROW_ACTIVE = "bg-[var(--accent-soft)] font-bold text-[var(--accent)]";
const ROW_IDLE = "text-[var(--text-sub)]";

export default function FolderList({
  folders,
  counts,
  activeFolderId,
  unassignedCount,
  unassignedActive = false,
}: FolderListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {folders.map((folder) => {
        const active = folder.id === activeFolderId;
        return (
          // folder-row: 마우스를 올리면 링크 수 대신 수정·삭제 버튼이 나타난다 (globals.css)
          <li key={folder.id} className="folder-row relative">
            <Link
              href={`/folder/${folder.id}`}
              aria-current={active ? "page" : undefined}
              className={`${ROW_BASE} ${active ? ROW_ACTIVE : ROW_IDLE}`}
            >
              <span className="truncate">{folder.name}</span>
              <span className="folder-count ml-2 text-[14px] tabular-nums">
                {counts[folder.id] ?? 0}
              </span>
            </Link>
            <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 gap-0.5">
              <EditFolderButton folder={folder} />
              <DeleteFolderButton folder={folder} isCurrentPage={active} />
            </div>
          </li>
        );
      })}
      {/* 미지정: 실제 폴더가 아니므로 수정·삭제 버튼이 없다 */}
      <li>
        <Link
          href="/unassigned"
          aria-current={unassignedActive ? "page" : undefined}
          className={`${ROW_BASE} ${unassignedActive ? ROW_ACTIVE : ROW_IDLE}`}
        >
          <span className="truncate">{UNASSIGNED_LABEL}</span>
          <span className="ml-2 text-[14px] tabular-nums">
            {unassignedCount}
          </span>
        </Link>
      </li>
    </ul>
  );
}
