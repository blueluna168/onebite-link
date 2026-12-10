// 인증 폼 입력 검사. 브라우저(먼저 빠르게 알려 주기)와 서버(최종 확인)에서 함께 쓴다.

// 6자 이상, 영문과 숫자를 각각 하나 이상 포함
const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
// 형식만 대략 확인한다. 실제로 쓸 수 있는 주소인지는 Supabase가 판단한다.
const EMAIL_RULE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_RULE_MESSAGE =
  "비밀번호는 영문과 숫자를 섞어 6자 이상으로 입력해 주세요.";
export const PASSWORD_MISMATCH_MESSAGE = "비밀번호가 일치하지 않습니다.";
export const INVALID_EMAIL_MESSAGE = "올바른 이메일 주소를 입력해 주세요.";

export function isValidEmail(email: string): boolean {
  return EMAIL_RULE.test(email);
}

// 새 비밀번호(회원가입, 비밀번호 재설정) 검사
export function validateNewPassword(
  password: string,
  passwordConfirm: string,
): string | null {
  if (!password || !passwordConfirm) return "비밀번호를 모두 입력해 주세요.";
  if (password !== passwordConfirm) return PASSWORD_MISMATCH_MESSAGE;
  if (!PASSWORD_RULE.test(password)) return PASSWORD_RULE_MESSAGE;
  return null;
}

export function validateSignup(
  email: string,
  password: string,
  passwordConfirm: string,
): string | null {
  if (!email || !password || !passwordConfirm) {
    return "이메일과 비밀번호를 모두 입력해 주세요.";
  }
  if (!isValidEmail(email)) return INVALID_EMAIL_MESSAGE;
  return validateNewPassword(password, passwordConfirm);
}
