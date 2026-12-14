import type { EmailOtpType } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

// Supabase 인증 메일(비밀번호 재설정 등)의 링크와 소셜 로그인(카카오)이 돌아오는 곳.
// 링크에 담긴 값으로 세션을 만든 뒤 next 로 받은 페이지로 보낸다.
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const next = safeNextPath(searchParams.get("next"));
  const isOAuth = searchParams.get("flow") === "oauth";

  // 카카오 동의 화면에서 사용자가 직접 취소한 경우: 오류 없이 로그인 페이지로 돌려보낸다.
  if (isOAuth && searchParams.get("error") === "access_denied") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  const supabase = createClient(await cookies());

  let ok = false;
  if (code) {
    // 기본 메일 템플릿: 요청한 브라우저에 저장해 둔 값과 맞춰 세션을 만든다.
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  } else if (tokenHash && type) {
    // 메일 템플릿을 token_hash 방식으로 바꾼 경우: 다른 브라우저에서 열어도 된다.
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });
    ok = !error;
  }

  if (ok) return NextResponse.redirect(new URL(next, request.url));

  // 소셜 로그인 실패 (카카오 쪽 오류, 세션 교환 실패 등)
  if (isOAuth) {
    return NextResponse.redirect(new URL("/login?error=oauth", request.url));
  }

  // 링크가 만료되었거나 이미 쓰였거나, 요청한 브라우저가 아닌 곳에서 연 경우
  return NextResponse.redirect(
    new URL("/forgot-password?error=link", request.url),
  );
}

// 다른 사이트로 보내는 데 악용되지 않도록 이 사이트 안의 경로만 받는다.
function safeNextPath(next: string | null): string {
  // "//evil.com", "/\evil.com" 은 브라우저가 다른 사이트 주소로 읽으므로 막는다.
  if (next && /^\/(?![/\\])/.test(next)) return next;
  return "/";
}
