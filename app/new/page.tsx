import type { Metadata } from "next";
import { Suspense } from "react";
import AppShell from "@/components/app-shell";
import NewLinkForm from "@/components/new-link-form";
import { getFolders } from "@/lib/folders";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "새 링크",
  description: "주소를 입력해 새 링크를 폴더에 저장합니다.",
};

export default function NewLinkPage() {
  return (
    <AppShell>
      <h1 className="mb-6 text-[26px] font-bold leading-[1.3]">새 링크</h1>
      {/* 폴더 선택지는 로그인한 사용자의 폴더라서, 요청마다 쿠키를 읽은 뒤 이어서 그린다 */}
      <Suspense fallback={<NewLinkFormFallback />}>
        <UserNewLinkForm />
      </Suspense>
    </AppShell>
  );
}

async function UserNewLinkForm() {
  const folders = await getFolders(await requireUser());
  return <NewLinkForm folders={folders} />;
}

function NewLinkFormFallback() {
  return (
    <div
      aria-hidden="true"
      className="card h-[260px] rounded-[16px] bg-[var(--card)]"
    />
  );
}
