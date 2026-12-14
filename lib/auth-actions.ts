"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import {
  INVALID_EMAIL_MESSAGE,
  isValidEmail,
  PASSWORD_RULE_MESSAGE,
  validateNewPassword,
  validateSignup,
} from "./auth";
import { getUserId } from "./session";

// 브라우저가 지금 쿠키 기준으로 로그인된 사용자가 누구인지 물어볼 때 쓴다.
// (다른 탭에서 로그아웃하거나 다른 계정으로 로그인했는지 확인하는 용도)
export async function getCurrentUserId(): Promise<string | null> {
  return getUserId();
}

export type SignupState = { error?: string };

// Supabase Auth 오류 코드를 사용자에게 보여 줄 한국어 문구로 바꾼다.
const SIGNUP_ERROR_MESSAGES: Record<string, string> = {
  user_already_exists: "이미 가입된 이메일입니다.",
  email_exists: "이미 가입된 이메일입니다.",
  email_address_invalid: "올바른 이메일 주소를 입력해 주세요.",
  validation_failed: "올바른 이메일 주소를 입력해 주세요.",
  weak_password: PASSWORD_RULE_MESSAGE,
  email_address_not_authorized: "이 이메일 주소로는 가입할 수 없습니다.",
  over_email_send_rate_limit:
    "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  signup_disabled: "지금은 회원가입을 할 수 없습니다.",
  email_provider_disabled: "지금은 이메일로 회원가입을 할 수 없습니다.",
};

const DEFAULT_SIGNUP_ERROR =
  "회원가입에 실패했습니다. 잠시 후 다시 시도해 주세요.";

export async function signUp(formData: FormData): Promise<SignupState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "");

  const invalid = validateSignup(email, password, passwordConfirm);
  if (invalid) return { error: invalid };

  const supabase = createClient(await cookies());
  const { error } = await supabase.auth.signUp({ email, password });

  if (error) {
    return {
      error: (error.code && SIGNUP_ERROR_MESSAGES[error.code]) ?? DEFAULT_SIGNUP_ERROR,
    };
  }

  redirect("/");
}

// 세션 쿠키를 지우고 로그인 페이지로 보낸다.
// 쿠키가 바뀌므로 브라우저에 남아 있던 보호 페이지 캐시도 함께 비워진다.
export async function signOut(): Promise<void> {
  const supabase = createClient(await cookies());
  await supabase.auth.signOut();
  redirect("/login");
}

export type LoginState = { error?: string };

const LOGIN_ERROR_MESSAGES: Record<string, string> = {
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
  email_not_confirmed: "이메일 인증을 마친 뒤 로그인해 주세요.",
  user_banned: "이용이 제한된 계정입니다.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  email_provider_disabled: "지금은 이메일로 로그인할 수 없습니다.",
};

const DEFAULT_LOGIN_ERROR = "로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.";

export async function signIn(formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "이메일과 비밀번호를 모두 입력해 주세요." };
  }

  const supabase = createClient(await cookies());
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      error: (error.code && LOGIN_ERROR_MESSAGES[error.code]) ?? DEFAULT_LOGIN_ERROR,
    };
  }

  redirect("/");
}

// 카카오 로그인 화면으로 보낸다.
// 카카오에서 동의를 마치면 /auth/callback 에서 세션을 만든 뒤 인덱스로 이동한다.
export async function signInWithKakao(): Promise<LoginState> {
  const redirectTo = new URL(
    "/auth/callback?flow=oauth",
    await getOrigin(),
  ).href;

  const supabase = createClient(await cookies());
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "kakao",
    options: { redirectTo },
  });

  if (error || !data.url) {
    return {
      error: "카카오 로그인을 시작하지 못했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  redirect(data.url);
}

const TOO_MANY_REQUESTS = "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.";

export type PasswordResetRequestState = { error?: string; sent?: boolean };

const RESET_REQUEST_ERROR_MESSAGES: Record<string, string> = {
  email_address_invalid: INVALID_EMAIL_MESSAGE,
  validation_failed: INVALID_EMAIL_MESSAGE,
  over_email_send_rate_limit:
    "메일을 너무 자주 요청했습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: TOO_MANY_REQUESTS,
  email_address_not_authorized: "이 이메일 주소로는 메일을 보낼 수 없습니다.",
};

// 입력한 이메일로 비밀번호 재설정 링크를 보낸다.
// 링크를 누르면 /auth/callback 에서 세션을 만든 뒤 /reset-password 로 이동한다.
export async function requestPasswordReset(
  formData: FormData,
): Promise<PasswordResetRequestState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "이메일을 입력해 주세요." };
  if (!isValidEmail(email)) return { error: INVALID_EMAIL_MESSAGE };

  const redirectTo = new URL(
    "/auth/callback?next=/reset-password",
    await getOrigin(),
  ).href;

  const supabase = createClient(await cookies());
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });

  // 가입하지 않은 이메일이어도 Supabase는 오류를 내지 않는다.
  // (가입 여부를 알려 주지 않기 위해서) 그래서 화면에도 똑같이 "보냈다"고 안내한다.
  if (error) {
    return {
      error:
        (error.code && RESET_REQUEST_ERROR_MESSAGES[error.code]) ??
        "메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }
  return { sent: true };
}

// 메일 속 링크가 돌아올 이 사이트의 주소 (예: http://localhost:3000)
async function getOrigin(): Promise<string> {
  const h = await headers();
  const origin = h.get("origin");
  if (origin) return origin;
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}

export type ResetPasswordState = { error?: string };

const RESET_EXPIRED_MESSAGE =
  "재설정 링크가 만료되었습니다. 비밀번호 찾기를 다시 진행해 주세요.";

const UPDATE_PASSWORD_ERROR_MESSAGES: Record<string, string> = {
  same_password: "지금 쓰는 비밀번호와 다른 비밀번호를 입력해 주세요.",
  weak_password: PASSWORD_RULE_MESSAGE,
  session_not_found: RESET_EXPIRED_MESSAGE,
  session_expired: RESET_EXPIRED_MESSAGE,
  over_request_rate_limit: TOO_MANY_REQUESTS,
};

// 재설정 링크로 만들어진 세션의 사용자 비밀번호를 바꾸고 인덱스로 보낸다.
export async function resetPassword(
  formData: FormData,
): Promise<ResetPasswordState> {
  const password = String(formData.get("password") ?? "");
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "");

  const invalid = validateNewPassword(password, passwordConfirm);
  if (invalid) return { error: invalid };

  const supabase = createClient(await cookies());
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { error: RESET_EXPIRED_MESSAGE };

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return {
      error:
        (error.code && UPDATE_PASSWORD_ERROR_MESSAGES[error.code]) ??
        "비밀번호를 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  redirect("/");
}
