import AppShell from "@/components/app-shell";
import LinkGrid from "@/components/link-grid";
import { folders, links } from "@/lib/mock-data";

export default function Home() {
  return (
    <AppShell allActive>
      <h1 className="mb-4 text-xl font-bold">All</h1>
      <LinkGrid links={links} folders={folders} />
    </AppShell>
  );
}
