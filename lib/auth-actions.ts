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
