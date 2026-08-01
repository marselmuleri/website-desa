import { NextRequest, NextResponse } from "next/server";
import { ADMIN_AUTH_COOKIE } from "@/lib/auth";
import type { VillageNewsArticle } from "@/lib/village-news";

const isBlobConfigured = !!process.env.BLOB_READ_WRITE_TOKEN;

export async function GET() {
  if (!isBlobConfigured) {
    return NextResponse.json(
      { news: null },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const { list } = await import("@vercel/blob");
    const { blobs } = await list({ prefix: "news-articles" });
    const articleBlob = blobs.find(
      (blob) => blob.pathname === "news-articles.json",
    );

    if (articleBlob) {
      const response = await fetch(articleBlob.url, { cache: "no-store" });

      if (response.ok) {
        const data = (await response.json()) as VillageNewsArticle[];
        return NextResponse.json(
          { news: data },
          { status: 200, headers: { "Cache-Control": "no-store" } },
        );
      }
    }
  } catch (error) {
    console.error(
      "Gagal membaca artikel dari Blob:",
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

  if (!isBlobConfigured) {
    return NextResponse.json(
      { error: "Vercel Blob not configured" },
      { status: 501 },
    );
  }

  try {
    const { articles } = (await request.json()) as {
      articles: VillageNewsArticle[];
    };
    const { put } = await import("@vercel/blob");

    await put("news-articles.json", JSON.stringify(articles), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });

    return NextResponse.json(
      { success: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error(
      "Gagal menyimpan artikel ke Blob:",
      error instanceof Error ? error.message : String(error),
    );
    return NextResponse.json(
      { error: "Failed to save articles" },
      { status: 500 },
    );
  }
}
