import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const updateSession = async (request: NextRequest) => {
  // Create an unmodified response
  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    supabaseUrl!,
    supabaseKey!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    },
  );

  // Reading the claims is what refreshes an expired session and triggers
  // `setAll` above. Without a session cookie this makes no network request.
  const { data } = await supabase.auth.getClaims();

  // 로그인하지 않은 사용자가 보호된 페이지에 오면 로그인 페이지로 보낸다.
  // 비밀번호 재설정 페이지는 메일 링크로 세션이 생겨야 쓸 수 있으니 비밀번호 찾기로 보낸다.
  const { pathname } = request.nextUrl;
  const redirectPath = data?.claims
    ? null
    : isProtectedPath(pathname)
      ? "/login"
      : pathname === "/reset-password"
        ? "/forgot-password"
        : null;

  if (redirectPath) {
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = redirectPath;
    targetUrl.search = "";
    const redirectResponse = NextResponse.redirect(targetUrl);
    // 세션을 정리하며 바뀐 쿠키(만료된 토큰 삭제 등)를 리다이렉트 응답에도 옮겨 담는다.
    for (const cookie of supabaseResponse.cookies.getAll()) {
      redirectResponse.cookies.set(cookie);
    }
    return redirectResponse;
  }

  return supabaseResponse
};

// 로그인한 사용자만 볼 수 있는 페이지: 인덱스, 폴더별, 미지정, 새 링크
// 여기에 없는 페이지(로그인·회원가입·개인정보 처리방침 /privacy 등)는 누구나 볼 수 있다.
// 개인정보 처리방침은 법상 로그인 없이 볼 수 있어야 하므로 여기에 넣지 않는다.
function isProtectedPath(pathname: string) {
  return (
    pathname === "/" ||
    pathname === "/new" ||
    pathname === "/unassigned" ||
    pathname.startsWith("/folder/")
  );
}
