import type { Metadata } from "next";
import AppShell from "@/components/app-shell";
import NewLinkForm from "@/components/new-link-form";
import { folders } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <AppShell>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">새 링크</h1>
      <NewLinkForm folders={folders} />
    </AppShell>
  );
}
