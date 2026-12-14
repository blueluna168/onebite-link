// 이 사이트의 주소. 소셜 로그인·인증 메일이 돌아올 주소와
// 오픈그래프 이미지 같은 절대 주소 메타 태그의 기준이 된다.
const PRODUCTION_URL = "https://onebite-link-iota.vercel.app";
const DEVELOPMENT_URL = "http://localhost:3000";

// 개발 모드(next dev)에서는 localhost, 그 밖에는 배포 주소를 쓴다.
// 배포 주소를 바꿀 때는 환경 변수 SITE_URL로 덮어쓸 수 있다.
export function getSiteUrl(): string {
  if (process.env.NODE_ENV === "development") return DEVELOPMENT_URL;
  return process.env.SITE_URL ?? PRODUCTION_URL;
}
