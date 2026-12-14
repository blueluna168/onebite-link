import type { Folder, LinkItem } from "@/lib/types";
import LinkCard from "./link-card";

type LinkGridProps = {
  links: LinkItem[];
  folders: Folder[];
  // 링크가 없을 때 보여줄 문구. 생략하면 기본 안내가 나온다.
  emptyMessage?: string;
};

export default function LinkGrid({
  links,
  folders,
  emptyMessage,
}: LinkGridProps) {
  if (links.length === 0) {
    return (
      <p className="card rounded-[16px] bg-[var(--card)] px-5 py-12 text-center text-[var(--text-sub)]">
        {emptyMessage ?? (
          <>
            아직 등록된 링크가 없습니다.
            <br />
            오른쪽 위 &lsquo;+ 새 링크&rsquo;로 추가해 보세요.
          </>
        )}
      </p>
    );
  }

  const folderNames = new Map(folders.map((f) => [f.id, f.name]));

  return (
    <ul className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2">
      {links.map((link) => (
        <li key={link.id}>
          {/* 폴더 이름이 없으면 LinkCard가 '미지정'으로 표시한다 */}
          <LinkCard
            link={link}
            folderName={folderNames.get(link.folderId)}
            folders={folders}
          />
        </li>
      ))}
    </ul>
  );
}

// 링크 목록을 불러오는 동안 보여 주는 자리 표시
export function LinkGridFallback() {
  return (
    <ul
      aria-hidden="true"
      className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2"
    >
      {[0, 1, 2, 3].map((i) => (
        <li
          key={i}
          className="card h-[240px] rounded-[16px] bg-[var(--card)]"
        />
      ))}
    </ul>
  );
}
