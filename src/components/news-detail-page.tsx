"use client";
/* eslint-disable @next/next/no-img-element -- Foto dapat berupa unggahan data URL atau URL eksternal dari admin. */

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAppState } from "@/components/app-provider";
import { formatNewsDate, type ContentBlock } from "@/lib/village-news";

const DROP_CAP =
  "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-[family-name:var(--font-heading)] first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.75] first-letter:text-[#4a5e2a]";

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  return progress;
}

function BlockImage({
  block,
}: {
  block: Extract<ContentBlock, { type: "image" }>;
}) {
  const size = block.size ?? "auto";
  const frameClass =
    size === "wide"
      ? "aspect-[16/9] w-full object-cover"
      : size === "tall"
        ? "mx-auto aspect-[3/4] max-w-[480px] w-full object-cover"
        : "max-h-[480px] w-full object-cover";

  return (
    <figure className="py-2">
      <div className="overflow-hidden rounded-2xl shadow-[0_8px_24px_rgba(74,94,42,.1)] ring-1 ring-[#dcd3bc]">
        <img
          src={block.src}
          alt={block.alt}
          loading="lazy"
          decoding="async"
          className={frameClass}
        />
      </div>
      {block.alt && (
        <figcaption className="mt-3 flex flex-col items-center gap-2 text-center text-sm italic text-[#6b715c]">
          <span className="block h-px w-10 bg-[#dcd3bc]" aria-hidden="true" />
          {block.alt}
        </figcaption>
      )}
    </figure>
  );
}

export function NewsDetailPage({ slug }: { slug: string }) {
  const { news } = useAppState();
  const progress = useScrollProgress();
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

  const firstTextIndex = article.content.findIndex(
    (block) => block.type === "text",
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-[#c8d6aa]/40"
      >
        <div
          className="h-full bg-[#d98a2b] transition-[width] duration-100 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <article className="mx-auto max-w-4xl">
        <Link
          href="/berita-desa"
          className="inline-flex items-center gap-2 rounded-full border border-[#dcd3bc] bg-white px-4 py-2 text-sm font-bold text-[#4a5e2a] transition hover:bg-[#f4e9d7]"
        >
          <span aria-hidden="true">←</span> Kembali ke Berita Desa
        </Link>

        <header className="mt-8 text-center">
          <p className="inline-flex items-center rounded-full bg-[#eef4e2] px-4 py-1.5 text-xs font-bold uppercase tracking-[.16em] text-[#4a5e2a]">
            {article.category}
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-balance text-[#2b301f] sm:text-5xl sm:leading-[1.15]">
            {article.title}
          </h1>
          <p className="mt-5 text-sm font-medium text-[#6b715c]">
            Oleh <span className="font-bold text-[#2b301f]">{article.author}</span>
            <span className="mx-2 text-[#a6b685]">·</span>
            {formatNewsDate(article.date)}
          </p>
          <div className="mx-auto mt-8 h-px w-16 bg-[#dcd3bc]" aria-hidden="true" />
        </header>

        <figure className="mt-10">
          <img
            src={article.imageUrl}
            alt={article.imageAlt}
            className="aspect-[16/9] w-full rounded-[24px] object-cover shadow-[0_10px_30px_rgba(74,94,42,.12)] ring-1 ring-[#dcd3bc]"
          />
          {article.imageAlt && (
            <figcaption className="mt-3 text-center text-sm italic text-[#6b715c]">
              {article.imageAlt}
            </figcaption>
          )}
        </figure>

        <div className="mx-auto mt-10 max-w-2xl space-y-7 text-lg leading-8 text-[#2b301f]">
          {article.content.map((block, index) =>
            block.type === "text" ? (
              <p
                key={`${index}-${block.text.slice(0, 40)}`}
                className={`text-pretty ${
                  block.align === "center"
                    ? "text-center"
                    : block.align === "right"
                      ? "text-right"
                      : block.align === "justify"
                        ? "text-justify"
                        : ""
                } ${index === firstTextIndex && !block.align ? DROP_CAP : ""}`}
              >
                {block.text}
              </p>
            ) : (
              <BlockImage
                key={`${index}-${block.src.slice(0, 40)}`}
                block={block}
              />
            ),
          )}
        </div>

        <div className="mx-auto mt-14 max-w-2xl border-t border-[#dcd3bc] pt-8">
          <Link
            href="/berita-desa"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#4a5e2a] transition hover:text-[#38471f]"
          >
            <span aria-hidden="true">←</span> Kembali ke Berita Desa
          </Link>
        </div>
      </article>
    </>
  );
}
