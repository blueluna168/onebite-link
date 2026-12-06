import type { Folder, LinkItem } from "./types";

// 임시 데이터: 실제 저장소가 붙으면 이 파일을 대체한다.
export const folders: Folder[] = [
  { id: "dev", name: "개발" },
  { id: "design", name: "디자인" },
  { id: "reading", name: "읽을거리" },
  { id: "tools", name: "도구" },
];

export const links: LinkItem[] = [
  {
    id: "1",
    title: "Next.js 문서",
    url: "https://nextjs.org/docs",
    description: "App Router, 캐싱, 서버 컴포넌트까지 공식 가이드 모음",
    folderId: "dev",
  },
  {
    id: "2",
    title: "React 공식 문서",
    url: "https://react.dev",
    description: "훅과 컴포넌트 설계를 처음부터 다시 배우기",
    folderId: "dev",
  },
  {
    id: "3",
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org/ko/",
    description: "HTML, CSS, JavaScript 레퍼런스",
    folderId: "dev",
  },
  {
    id: "4",
    title: "Tailwind CSS",
    url: "https://tailwindcss.com/docs",
    description: "유틸리티 클래스 목록과 테마 설정 방법",
    folderId: "design",
  },
  {
    id: "5",
    title: "Refactoring UI",
    url: "https://www.refactoringui.com",
    description: "개발자를 위한 실용적인 UI 디자인 팁",
    folderId: "design",
  },
  {
    id: "6",
    title: "Hacker News",
    url: "https://news.ycombinator.com",
    description: "매일 훑어보는 기술 뉴스",
    folderId: "reading",
  },
  {
    id: "7",
    title: "GitHub",
    url: "https://github.com",
    description: "저장소와 이슈, 풀 리퀘스트",
    folderId: "tools",
  },
  {
    id: "8",
    title: "Can I use",
    url: "https://caniuse.com",
    description: "브라우저별 웹 기능 지원 현황 확인",
    folderId: "tools",
  },
];
