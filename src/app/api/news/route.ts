import { NextRequest, NextResponse } from "next/server";
import { ADMIN_AUTH_COOKIE } from "@/lib/auth";
import type { VillageNewsArticle } from "@/lib/village-news";

const isBlobConfigured = !!process.env.BLOB_READ_WRITE_TOKEN;

export async function GET() {
  if (!isBlobConfigured) {
    return NextResponse.json({ news: null }, { status: 200 });
  }

  try {
    const { list } = await import("@vercel/blob");
    const { blobs } = await list({ prefix: "news-articles" });

    if (blobs.length > 0) {
      const response = await fetch(blobs[0].url, { cache: "no-store" });

      if (response.ok) {
        const data = (await response.json()) as VillageNewsArticle[];
        return NextResponse.json({ news: data }, { status: 200 });
      }
    }
  } catch {
    // Vercel Blob unavailable — return null so client falls back to defaults
  }

  return NextResponse.json({ news: null }, { status: 200 });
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
      contentType: "application/json",
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save articles" },
      { status: 500 },
    );
  }
}
