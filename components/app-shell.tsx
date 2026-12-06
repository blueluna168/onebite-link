import { folders, links } from "@/lib/mock-data";
import Header from "./header";
import Sidebar from "./sidebar";

type AppShellProps = {
  children: React.ReactNode;
  // 인덱스 페이지처럼 전체 목록을 보고 있을 때만 All을 선택 상태로 표시
  allActive?: boolean;
  // 폴더 페이지에서 현재 보고 있는 폴더
  activeFolderId?: string;
};

export default function AppShell({
  children,
  allActive = false,
  activeFolderId,
}: AppShellProps) {
  const counts: Record<string, number> = {};
  for (const link of links) {
    counts[link.folderId] = (counts[link.folderId] ?? 0) + 1;
  }

  return (
    <>
      <Header />
      <div className="flex flex-1">
        <Sidebar
          folders={folders}
          counts={counts}
          totalCount={links.length}
          allActive={allActive}
          activeFolderId={activeFolderId}
        />
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </>
  );
}
