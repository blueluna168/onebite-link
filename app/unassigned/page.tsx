import type { Metadata } from "next";
import AppShell from "@/components/app-shell";
import LinkGrid from "@/components/link-grid";
import { getFolders } from "@/lib/folders";
import { getLinks, getUnassignedLinks } from "@/lib/links";
import { UNASSIGNED_LABEL } from "@/lib/types";

export const metadata: Metadata = {
  title: `${UNASSIGNED_LABEL} | 한입 링크`,
};

export default async function UnassignedPage() {
  const [folders, links] = await Promise.all([getFolders(), getLinks()]);

  return (
    <AppShell unassignedActive>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">
        {UNASSIGNED_LABEL}
      </h1>
      <LinkGrid
        links={getUnassignedLinks(links, folders)}
        folders={folders}
        emptyMessage="폴더가 지정되지 않은 링크가 없습니다."
      />
    </AppShell>
  );
}
