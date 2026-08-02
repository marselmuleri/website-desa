"use client";
/* eslint-disable @next/next/no-img-element -- Foto dapat berupa unggahan data URL atau URL eksternal dari admin. */

import Link from "next/link";
import { useState } from "react";
import { useAppState } from "@/components/app-provider";
import { NewsEditor } from "@/components/news-editor";
import { formatNewsDate, type VillageNewsArticle } from "@/lib/village-news";

const emptyArticle = (): VillageNewsArticle => ({
  slug: "",
  title: "",
  excerpt: "",
  content: [{ type: "text", text: "" }],
  date: new Date().toISOString().slice(0, 10),
  category: "Kegiatan Warga",
  author: "Redaksi Desa Sambilawang",
  imageUrl: "/images/Sambilawang.jpeg",
  imageAlt: "Foto kegiatan Desa Sambilawang",
});

function makeSlug(title: string) {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function NewsPage() {
  const { isAdmin, news, updateNews } = useAppState();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<VillageNewsArticle | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<VillageNewsArticle | null>(null);
  const [notice, setNotice] = useState("");

  const startCreate = () => {
    setDraft(emptyArticle());
    setEditing(true);
  };

  const startEdit = (article: VillageNewsArticle) => {
    setDraft({ ...article, content: [...article.content] });
    setEditing(true);
  };

  const saveArticle = async () => {
    if (!draft || !draft.title.trim() || !draft.excerpt.trim()) return;
    const hasText = draft.content.some(
      (b) => b.type === "text" && b.text.trim(),
    );
    if (!hasText) return;
    const slug = draft.slug || makeSlug(draft.title);
    const content = draft.content
      .filter((b) => b.type !== "text" || b.text.trim())
      .map((b) => (b.type === "text" ? { ...b, text: b.text.trim() } : b));
    const article = { ...draft, slug, content };
    const isExisting = news.some((item) => item.slug === draft.slug);
    const sync = await updateNews(
      isExisting
        ? news.map((item) => (item.slug === draft.slug ? article : item))
        : [article, ...news],
    );
    setEditing(false);
    setDraft(null);
    setNotice(
      !sync.ok
        ? sync.status
          ? `Artikel disimpan di perangkat ini, tetapi gagal disinkronkan ke server (HTTP ${sync.status}).`
          : "Artikel disimpan di perangkat ini, tetapi gagal disinkronkan ke server (jaringan)."
        : isExisting
          ? "Artikel berhasil diperbarui."
          : "Artikel baru berhasil diterbitkan.",
    );
  };

  const handleDelete = async (article: VillageNewsArticle) => {
    const sync = await updateNews(
      news.filter((item) => item.slug !== article.slug),
    );
    setConfirmDelete(null);
    setNotice(
      !sync.ok
        ? sync.status
          ? `Artikel dihapus di perangkat ini, tetapi gagal disinkronkan ke server (HTTP ${sync.status}).`
          : "Artikel dihapus di perangkat ini, tetapi gagal disinkronkan ke server (jaringan)."
        : "Artikel berhasil dihapus.",
    );
  };

  const [featuredArticle, ...otherArticles] = news;

  return (
    <div className="space-y-10">
      <section className="rounded-[24px] border border-[#dcd3bc] bg-[#f4e9d7] p-6 shadow-[0_10px_30px_rgba(74,94,42,.05)] lg:p-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4a5e2a]">
              Informasi Desa
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight text-[#2b301f] sm:text-5xl">
              Berita Desa
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#6b715c] sm:text-lg">
              Reportase kegiatan, layanan, dan kabar terbaru dari Desa
              Sambilawang.
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={startCreate}
              className="rounded-xl bg-[#4a5e2a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#38471f]"
            >
              + Tambah Artikel
            </button>
          )}
        </div>
      </section>

      {isAdmin && editing && draft && (
        <NewsEditor
          draft={draft}
          setDraft={setDraft}
          onSave={saveArticle}
          onCancel={() => {
            setEditing(false);
            setDraft(null);
          }}
        />
      )}
      {notice && (
        <p className="rounded-xl border border-[#a6b685] bg-[#c8d6aa] px-4 py-3 text-sm font-bold text-[#2b301f]">
          {notice}
        </p>
      )}

      {featuredArticle ? (
        <section aria-labelledby="berita-terbaru">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4a5e2a]">
            Pilihan Utama
          </p>
          <h2
            id="berita-terbaru"
            className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f]"
          >
            Berita terbaru
          </h2>
          <NewsCard
            article={featuredArticle}
            featured
            onEdit={isAdmin ? startEdit : undefined}
            onDelete={
              isAdmin ? () => setConfirmDelete(featuredArticle) : undefined
            }
          />
        </section>
      ) : (
        <p className="rounded-[24px] border border-dashed border-[#dcd3bc] p-8 text-[#6b715c]">
          Belum ada artikel berita.
        </p>
      )}

      {otherArticles.length > 0 && (
        <section aria-labelledby="reportase-lainnya">
          <h2
            id="reportase-lainnya"
            className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f]"
          >
            Reportase lainnya
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {otherArticles.map((article) => (
              <NewsCard
                key={article.slug}
                article={article}
                onEdit={isAdmin ? startEdit : undefined}
                onDelete={
                  isAdmin ? () => setConfirmDelete(article) : undefined
                }
              />
            ))}
          </div>
        </section>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-[24px] border border-[#dcd3bc] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,.25)]">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#4a5e2a]">
              Konfirmasi
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2b301f]">
              Hapus artikel ini?
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#6b715c]">
              &ldquo;{confirmDelete.title}&rdquo; akan dihapus dari Berita Desa.
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl border border-[#4a5e2a] px-4 py-2.5 text-sm font-bold text-[#4a5e2a] transition hover:bg-[#f4e9d7]"
              >
                Batal
              </button>
              <button
                onClick={() => void handleDelete(confirmDelete)}
                className="rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-800"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function NewsCard({
  article,
  featured = false,
  onEdit,
  onDelete,
}: {
  article: VillageNewsArticle;
  featured?: boolean;
  onEdit?: (article: VillageNewsArticle) => void;
  onDelete?: () => void;
}) {
  return (
    <article
      className={`group mt-5 overflow-hidden rounded-[24px] border border-[#dcd3bc] bg-white shadow-[0_10px_30px_rgba(74,94,42,.08)] transition hover:shadow-[0_18px_45px_rgba(74,94,42,.14)] ${featured ? "grid md:grid-cols-[1.05fr_.95fr]" : ""}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.imageAlt}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${featured ? "h-64 md:h-full" : "h-48"}`}
        />
        <p className="absolute left-4 top-4 rounded-full bg-[#4a5e2a]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          {article.category}
        </p>
      </div>
      <div className="p-6 lg:p-8">
        <p className="text-xs font-bold uppercase tracking-[.14em] text-[#4a5e2a]">
          {formatNewsDate(article.date)}
        </p>
        <h3 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-[#2b301f] transition group-hover:text-[#4a5e2a]">
          {article.title}
        </h3>
        <p className="mt-3 leading-7 text-[#6b715c]">{article.excerpt}</p>
        <Link
          href={`/berita-desa/${article.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#4a5e2a] transition group-hover:gap-2.5 group-hover:text-[#38471f]"
        >
          Baca selengkapnya <span aria-hidden="true">→</span>
        </Link>
        {onEdit && (
          <div className="mt-5 flex gap-2 border-t border-[#dcd3bc] pt-4">
            <button
              onClick={() => onEdit(article)}
              className="text-sm font-bold text-[#4a5e2a]"
            >
              Edit
            </button>
            <button
              onClick={onDelete}
              className="text-sm font-bold text-red-700"
            >
              Hapus
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
