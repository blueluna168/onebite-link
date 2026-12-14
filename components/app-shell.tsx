import { Suspense } from "react";
import { getFolders } from "@/lib/folders";
import { getLinks, getUnassignedLinks } from "@/lib/links";
import { requireUser } from "@/lib/session";
import AuthWatcher from "./auth-watcher";
import Header from "./header";
import Sidebar from "./sidebar";

type ActiveProps = {
  // 인덱스 페이지처럼 전체 목록을 보고 있을 때만 All을 선택 상태로 표시
  allActive?: boolean;
  // 폴더 페이지에서 현재 보고 있는 폴더
  activeFolderId?: string;
  // 미지정 페이지를 보고 있을 때
  unassignedActive?: boolean;
};

type AppShellProps = ActiveProps & {
  children: React.ReactNode;
};

// 헤더와 틀은 바로 보이고, 로그인한 사용자의 폴더가 필요한 사이드바는 이어서 채워진다.
export default function AppShell({ children, ...active }: AppShellProps) {
  return (
    <>
      <Header />
      <div className="mx-auto flex w-full max-w-[920px] flex-1 flex-col gap-6 px-5 pt-9 pb-16 sm:flex-row sm:items-start">
        <Suspense fallback={<SidebarFallback />}>
          <UserSidebar {...active} />
        </Suspense>
        <main className="w-full min-w-0 max-w-[640px] flex-1">{children}</main>
      </div>
    </>
  );
}

async function UserSidebar({
  allActive = false,
  activeFolderId,
  unassignedActive = false,
}: ActiveProps) {
  const userId = await requireUser();
  const [folders, links] = await Promise.all([
    getFolders(userId),
    getLinks(userId),
  ]);
  const counts: Record<string, number> = {};
  for (const link of links) {
    counts[link.folderId] = (counts[link.folderId] ?? 0) + 1;
  }

  return (
    <>
      <AuthWatcher userId={userId} />
      <Sidebar
        folders={folders}
        counts={counts}
        totalCount={links.length}
        unassignedCount={getUnassignedLinks(links, folders).length}
        allActive={allActive}
        activeFolderId={activeFolderId}
        unassignedActive={unassignedActive}
      />
    </>
  );
}

function SidebarFallback() {
  return (
    <aside
      aria-hidden="true"
      className="card flex w-full shrink-0 flex-col gap-2 rounded-[16px] bg-[var(--card)] p-2 sm:sticky sm:top-[92px] sm:w-[216px]"
    >
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-[42px] rounded-[12px] bg-[var(--hover-bg)]" />
      ))}
    </aside>
  );
}
