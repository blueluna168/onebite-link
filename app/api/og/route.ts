import type { NextRequest } from "next/server";
import { fetchOpenGraph, OpenGraphError } from "@/lib/og";

// GET /api/og?url=https://example.com
// 응답: { url, title, description, image }
export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");
  if (!url) {
    return Response.json(
      { error: "url 쿼리 파라미터가 필요합니다." },
      { status: 400 },
    );
  }

  try {
    return Response.json(await fetchOpenGraph(url));
  } catch (error) {
    if (error instanceof OpenGraphError) {
      return Response.json({ error: error.message }, { status: 422 });
    }
    throw error;
  }
}
