import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppShell from "@/components/app-shell";
import LinkGrid from "@/components/link-grid";
import { getFolders } from "@/lib/folders";
import { links } from "@/lib/mock-data";

// 빌드 시점에 있던 폴더는 미리 만들어 두고, 이후 추가된 폴더는 첫 방문 때 렌더링된다.
export async function generateStaticParams() {
  const folders = await getFolders();
  return folders.map((folder) => ({ folderId: folder.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/folder/[folderId]">): Promise<Metadata> {
  const { folderId } = await params;
  const folder = (await getFolders()).find((f) => f.id === folderId);
  return { title: folder ? `${folder.name} | 한입 링크` : "한입 링크" };
}

export default async function FolderPage({
  params,
}: PageProps<"/folder/[folderId]">) {
  const { folderId } = await params;
  const folders = await getFolders();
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
