import { getFolders } from "@/lib/folders";
import { links } from "@/lib/mock-data";
import Header from "./header";
import Sidebar from "./sidebar";

type AppShellProps = {
  children: React.ReactNode;
  // 인덱스 페이지처럼 전체 목록을 보고 있을 때만 All을 선택 상태로 표시
  allActive?: boolean;
  // 폴더 페이지에서 현재 보고 있는 폴더
  activeFolderId?: string;
};

export default async function AppShell({
  children,
  allActive = false,
  activeFolderId,
}: AppShellProps) {
  const folders = await getFolders();
  const counts: Record<string, number> = {};
  for (const link of links) {
    counts[link.folderId] = (counts[link.folderId] ?? 0) + 1;
  }

  return (
    <>
      <Header />
      <div className="mx-auto flex w-full max-w-[920px] flex-1 flex-col gap-6 px-5 pt-9 pb-16 sm:flex-row sm:items-start">
        <Sidebar
          folders={folders}
          counts={counts}
          totalCount={links.length}
          allActive={allActive}
          activeFolderId={activeFolderId}
        />
        <main className="w-full min-w-0 max-w-[640px] flex-1">{children}</main>
      </div>
    </>
  );
}
