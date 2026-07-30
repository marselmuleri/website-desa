"use client";
/* eslint-disable @next/next/no-img-element -- Foto dapat berupa unggahan data URL atau URL eksternal dari admin. */

import Link from "next/link";
import { useAppState } from "@/components/app-provider";
import { formatNewsDate } from "@/lib/village-news";

export function NewsDetailPage({ slug }: { slug: string }) {
  const { news } = useAppState();
  const article = news.find((item) => item.slug === slug);
  if (!article)
    return (
      <div>
        <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold">
          Artikel tidak ditemukan
        </h1>
        <Link
          href="/berita-desa"
          className="mt-5 inline-flex font-bold text-[#4a5e2a]"
        >
          ← Kembali ke Berita Desa
        </Link>
      </div>
    );
  return (
    <article className="mx-auto max-w-4xl">
      <Link
        href="/berita-desa"
        className="inline-flex text-sm font-bold text-[#4a5e2a] hover:text-[#38471f]"
      >
        ← Kembali ke Berita Desa
      </Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-[#4a5e2a]">
        {article.category} · {formatNewsDate(article.date)}
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight text-[#2b301f] sm:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 text-sm font-medium text-[#6b715c]">
        Oleh {article.author}
      </p>
      <img
        src={article.imageUrl}
        alt={article.imageAlt}
        className="mt-8 h-72 w-full rounded-[24px] object-cover sm:h-96"
      />
      <div className="mt-8 space-y-5 text-lg leading-8 text-[#2b301f]">
        {article.content.map((block, index) =>
          block.type === "text" ? (
            <p key={`${index}-${block.text.slice(0, 40)}`}>{block.text}</p>
          ) : (
            <figure key={`${index}-${block.src.slice(0, 40)}`}>
              <img
                src={block.src}
                alt={block.alt}
                className="w-full rounded-[24px] object-cover"
              />
              {block.alt && (
                <figcaption className="mt-2 text-center text-sm italic text-[#6b715c]">
                  {block.alt}
                </figcaption>
              )}
            </figure>
          ),
        )}
      </div>
    </article>
  );
}
