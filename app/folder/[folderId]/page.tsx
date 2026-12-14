import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AppShell from "@/components/app-shell";
import LinkGrid from "@/components/link-grid";
import { getFolders } from "@/lib/folders";
import { getLinks } from "@/lib/links";
import { requireUser } from "@/lib/session";

// 폴더 페이지는 미리 만들어 두지 않고 방문할 때마다 그린다.
// (generateStaticParams로 미리 만들어 두면, 링크·폴더를 바꾼 직후의 첫 방문에
//  바뀌기 전 화면이 한 번 나온다.)
// 헤더와 사이드바는 fallback으로 먼저 보이고, 폴더 내용이 곧바로 이어서 채워진다.

export async function generateMetadata({
  params,
}: PageProps<"/folder/[folderId]">): Promise<Metadata> {
  const { folderId } = await params;
  const folder = (await getFolders(await requireUser())).find(
    (f) => f.id === folderId,
  );
  if (!folder) return { title: "폴더를 찾을 수 없음" };
  return {
    title: folder.name,
    description: `'${folder.name}' 폴더에 저장한 링크 모음`,
  };
}

export default function FolderPage({
  params,
}: PageProps<"/folder/[folderId]">) {
  return (
    <Suspense fallback={<FolderPageFallback />}>
      {params.then(({ folderId }) => (
        <FolderContent folderId={folderId} />
      ))}
    </Suspense>
  );
}

function FolderPageFallback() {
  return (
    <AppShell>
      <div
        aria-hidden="true"
        className="mb-6 h-[34px] w-32 rounded-[8px] bg-[var(--disabled)]"
      />
    </AppShell>
  );
}

async function FolderContent({ folderId }: { folderId: string }) {
  const userId = await requireUser();
  const [folders, links] = await Promise.all([
    getFolders(userId),
    getLinks(userId),
  ]);
  // 다른 사용자의 폴더는 목록에 없으므로 없는 폴더처럼 404가 된다.
  const folder = folders.find((f) => f.id === folderId);
  if (!folder) notFound();

  const folderLinks = links.filter((link) => link.folderId === folder.id);

  return (
    <AppShell activeFolderId={folder.id}>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">
        {folder.name}
      </h1>
      <LinkGrid links={folderLinks} folders={folders} />
    </AppShell>
  );
}
