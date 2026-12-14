import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/utils/supabase/server";

// 지금 로그인한 사용자의 id. 로그인하지 않았으면 null.
// 한 요청 안에서 사이드바·본문 등 여러 곳이 불러도 세션 확인은 한 번만 한다.
export const getUserId = cache(async (): Promise<string | null> => {
  const supabase = createClient(await cookies());
  const { data } = await supabase.auth.getClaims();
  return data?.claims.sub ?? null;
});

// 로그인한 사용자만 계속 진행시킨다. 로그인하지 않았으면 로그인 페이지로 보낸다.
// 페이지 접근은 proxy가 먼저 막지만, 서버 액션은 어느 주소로든 호출될 수 있어서
// 데이터를 바꾸는 액션마다 이 함수로 한 번 더 확인한다.
export async function requireUser(): Promise<string> {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  return userId;
}
