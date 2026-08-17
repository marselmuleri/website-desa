import { NextRequest, NextResponse } from "next/server";
import { ADMIN_AUTH_COOKIE } from "@/lib/auth";
import { getAllNews, isPostgresConfigured, replaceAllNews } from "@/lib/news-db";
import type { VillageNewsArticle } from "@/lib/village-news";

export async function GET() {
  if (!isPostgresConfigured) {
    return NextResponse.json(
      { news: null },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const news = await getAllNews();
    return NextResponse.json(
      { news },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error(
      "Gagal membaca artikel dari Postgres:",
      error instanceof Error ? error.message : String(error),
    );
  }

  return NextResponse.json(
    { news: null },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  const cookie = request.cookies.get(ADMIN_AUTH_COOKIE);

  if (cookie?.value !== "1") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isPostgresConfigured) {
    return NextResponse.json(
      { error: "Postgres not configured" },
      { status: 503 },
    );
  }

  try {
    const { articles } = (await request.json()) as {
      articles: VillageNewsArticle[];
    };

    await replaceAllNews(articles);

    return NextResponse.json(
      { success: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error(
      "Gagal menyimpan artikel ke Postgres:",
      error instanceof Error ? error.message : String(error),
    );
    return NextResponse.json(
      { error: "Failed to save articles" },
      { status: 500 },
    );
  }
}
