"use client";

import { useEffect } from "react";
import { getCurrentUserId } from "@/lib/auth-actions";

type AuthWatcherProps = {
  // 이 화면을 그릴 때 로그인되어 있던 사용자
  userId: string;
};

// 다른 탭에서 로그아웃하거나 다른 계정으로 로그인한 뒤 이 탭으로 돌아오면,
// 이전 계정의 화면이 남아 있지 않도록 페이지를 처음부터 다시 불러온다.
// (같은 탭에서의 로그인·로그아웃은 쿠키가 바뀌면서 Next.js가 화면 캐시를 이미 비운다.)
export default function AuthWatcher({ userId }: AuthWatcherProps) {
  useEffect(() => {
    let checking = false;

    const check = async () => {
      if (document.visibilityState !== "visible" || checking) return;
      checking = true;
      try {
        const current = await getCurrentUserId();
        // 로그아웃된 경우(null)에도 새로 불러오면 proxy가 로그인 페이지로 보낸다.
        if (current !== userId) window.location.reload();
      } catch {
        // 네트워크 오류 등은 다음에 탭으로 돌아올 때 다시 확인한다.
      } finally {
        checking = false;
      }
    };

    document.addEventListener("visibilitychange", check);
    return () => document.removeEventListener("visibilitychange", check);
  }, [userId]);

  return null;
}
