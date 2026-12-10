"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { PASSWORD_RULE_MESSAGE, validateSignup } from "./auth";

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
