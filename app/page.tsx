import AppShell from "@/components/app-shell";
import LinkGrid from "@/components/link-grid";
import { getFolders } from "@/lib/folders";
import { getLinks } from "@/lib/links";

export default async function Home() {
  const [folders, links] = await Promise.all([getFolders(), getLinks()]);

  return (
    <AppShell allActive>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">All</h1>
      <LinkGrid links={links} folders={folders} />
    </AppShell>
  );
}
