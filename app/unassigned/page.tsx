import type { Metadata } from "next";
import { Suspense } from "react";
import AppShell from "@/components/app-shell";
import LinkGrid, { LinkGridFallback } from "@/components/link-grid";
import { getFolders } from "@/lib/folders";
import { getLinks, getUnassignedLinks } from "@/lib/links";
import { requireUser } from "@/lib/session";
import { UNASSIGNED_LABEL } from "@/lib/types";

export const metadata: Metadata = {
  title: UNASSIGNED_LABEL,
  description: "폴더를 지정하지 않은 링크 모음",
};

export default function UnassignedPage() {
  return (
    <AppShell unassignedActive>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">
        {UNASSIGNED_LABEL}
      </h1>
      <Suspense fallback={<LinkGridFallback />}>
        <UnassignedLinks />
      </Suspense>
    </AppShell>
  );
}

async function UnassignedLinks() {
  const userId = await requireUser();
  const [folders, links] = await Promise.all([
    getFolders(userId),
    getLinks(userId),
  ]);
  return (
    <LinkGrid
      links={getUnassignedLinks(links, folders)}
      folders={folders}
      emptyMessage="폴더가 지정되지 않은 링크가 없습니다."
    />
  );
}
