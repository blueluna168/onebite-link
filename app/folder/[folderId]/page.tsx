import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppShell from "@/components/app-shell";
import LinkGrid from "@/components/link-grid";
import { folders, links } from "@/lib/mock-data";

export function generateStaticParams() {
  return folders.map((folder) => ({ folderId: folder.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/folder/[folderId]">): Promise<Metadata> {
  const { folderId } = await params;
  const folder = folders.find((f) => f.id === folderId);
  return { title: folder ? `${folder.name} | 한입 링크` : "한입 링크" };
}

export default async function FolderPage({
  params,
}: PageProps<"/folder/[folderId]">) {
  const { folderId } = await params;
  const folder = folders.find((f) => f.id === folderId);
  if (!folder) notFound();

  const folderLinks = links.filter((link) => link.folderId === folder.id);

  return (
    <AppShell activeFolderId={folder.id}>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">{folder.name}</h1>
      <LinkGrid links={folderLinks} folders={folders} />
    </AppShell>
  );
}
