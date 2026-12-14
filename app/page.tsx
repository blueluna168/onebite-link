import { Suspense } from "react";
import AppShell from "@/components/app-shell";
import LinkGrid, { LinkGridFallback } from "@/components/link-grid";
import { getFolders } from "@/lib/folders";
import { getLinks } from "@/lib/links";
import { requireUser } from "@/lib/session";

export default function Home() {
  return (
    <AppShell allActive>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">All</h1>
      {/* 로그인한 사용자의 링크만 보여 주므로, 요청마다 쿠키를 읽은 뒤 이어서 그린다 */}
      <Suspense fallback={<LinkGridFallback />}>
        <AllLinks />
      </Suspense>
    </AppShell>
  );
}

async function AllLinks() {
  const userId = await requireUser();
  const [folders, links] = await Promise.all([
    getFolders(userId),
    getLinks(userId),
  ]);
  return <LinkGrid links={links} folders={folders} />;
}
