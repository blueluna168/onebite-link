import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

// 로그인한 사용자만 계속 진행시킨다. 로그인하지 않았으면 로그인 페이지로 보낸다.
// 페이지 접근은 proxy가 먼저 막지만, 서버 액션은 어느 주소로든 호출될 수 있어서
// 데이터를 바꾸는 액션마다 이 함수로 한 번 더 확인한다.
export async function requireUser(): Promise<string> {
  const supabase = createClient(await cookies());
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");
  return data.claims.sub;
}
