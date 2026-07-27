"use client";
/* eslint-disable @next/next/no-img-element -- Foto dapat berupa unggahan data URL atau URL eksternal dari admin. */

import Link from "next/link";
import { ChangeEvent, useState } from "react";
import { useAppState } from "@/components/app-provider";
import { formatNewsDate, type VillageNewsArticle } from "@/lib/village-news";

const emptyArticle = (): VillageNewsArticle => ({
  slug: "",
  title: "",
  excerpt: "",
  content: [""],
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
  const [notice, setNotice] = useState("");

  const startCreate = () => {
    setDraft(emptyArticle());
    setEditing(true);
  };

  const startEdit = (article: VillageNewsArticle) => {
    setDraft({ ...article, content: [...article.content] });
    setEditing(true);
  };

  const saveArticle = () => {
    if (!draft || !draft.title.trim() || !draft.excerpt.trim() || !draft.content.some((paragraph) => paragraph.trim())) return;
    const slug = draft.slug || makeSlug(draft.title);
    const article = { ...draft, slug, content: draft.content.filter((paragraph) => paragraph.trim()) };
    const isExisting = news.some((item) => item.slug === draft.slug);
    updateNews(isExisting ? news.map((item) => item.slug === draft.slug ? article : item) : [article, ...news]);
    setEditing(false);
    setDraft(null);
    setNotice(isExisting ? "Artikel berhasil diperbarui." : "Artikel baru berhasil diterbitkan.");
  };

  const handlePhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !draft) return;
    if (!file.type.startsWith("image/")) {
      setNotice("Pilih file gambar yang valid.");
      return;
    }
    if (file.size > 1_500_000) {
      setNotice("Ukuran foto maksimal 1,5 MB agar penyimpanan browser tetap aman.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setDraft((current) => current ? { ...current, imageUrl: String(reader.result) } : current);
    reader.readAsDataURL(file);
  };

  const [featuredArticle, ...otherArticles] = news;

  return (
    <div className="space-y-10">
      <section className="rounded-[24px] border border-[#dcd3bc] bg-[#f4e9d7] p-6 shadow-[0_10px_30px_rgba(74,94,42,.05)] lg:p-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4a5e2a]">Informasi Desa</p><h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight text-[#2b301f] sm:text-5xl">Berita Desa</h1><p className="mt-4 max-w-2xl text-base leading-7 text-[#6b715c] sm:text-lg">Reportase kegiatan, layanan, dan kabar terbaru dari Desa Sambilawang.</p></div>
          {isAdmin && <button onClick={startCreate} className="rounded-xl bg-[#4a5e2a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#38471f]">+ Tambah Artikel</button>}
        </div>
      </section>

      {isAdmin && editing && draft && <NewsEditor draft={draft} setDraft={setDraft} onPhotoChange={handlePhoto} onSave={saveArticle} onCancel={() => { setEditing(false); setDraft(null); }} />}
      {notice && <p className="rounded-xl border border-[#a6b685] bg-[#c8d6aa] px-4 py-3 text-sm font-bold text-[#2b301f]">{notice}</p>}

      {featuredArticle ? <section aria-labelledby="berita-terbaru"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4a5e2a]">Pilihan Utama</p><h2 id="berita-terbaru" className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f]">Berita terbaru</h2><NewsCard article={featuredArticle} featured onEdit={isAdmin ? startEdit : undefined} onDelete={isAdmin ? () => updateNews(news.filter((item) => item.slug !== featuredArticle.slug)) : undefined} /></section> : <p className="rounded-[24px] border border-dashed border-[#dcd3bc] p-8 text-[#6b715c]">Belum ada artikel berita.</p>}
      {otherArticles.length > 0 && <section aria-labelledby="reportase-lainnya"><h2 id="reportase-lainnya" className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f]">Reportase lainnya</h2><div className="mt-5 grid gap-6 md:grid-cols-2">{otherArticles.map((article) => <NewsCard key={article.slug} article={article} onEdit={isAdmin ? startEdit : undefined} onDelete={isAdmin ? () => updateNews(news.filter((item) => item.slug !== article.slug)) : undefined} />)}</div></section>}
    </div>
  );
}

function NewsCard({ article, featured = false, onEdit, onDelete }: { article: VillageNewsArticle; featured?: boolean; onEdit?: (article: VillageNewsArticle) => void; onDelete?: () => void }) {
  return <article className={`mt-5 overflow-hidden rounded-[24px] border border-[#dcd3bc] bg-white shadow-[0_10px_30px_rgba(74,94,42,.08)] ${featured ? "grid md:grid-cols-[1.05fr_.95fr]" : ""}`}><img src={article.imageUrl} alt={article.imageAlt} className={featured ? "h-64 w-full object-cover md:h-full" : "h-48 w-full object-cover"} /><div className="p-6 lg:p-8"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#4a5e2a]">{article.category} · {formatNewsDate(article.date)}</p><h3 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-[#2b301f]">{article.title}</h3><p className="mt-3 leading-7 text-[#6b715c]">{article.excerpt}</p><Link href={`/berita-desa/${article.slug}`} className="mt-5 inline-flex text-sm font-bold text-[#4a5e2a] hover:text-[#38471f]">Baca selengkapnya →</Link>{onEdit && <div className="mt-5 flex gap-2 border-t border-[#dcd3bc] pt-4"><button onClick={() => onEdit(article)} className="text-sm font-bold text-[#4a5e2a]">Edit</button><button onClick={onDelete} className="text-sm font-bold text-red-700">Hapus</button></div>}</div></article>;
}

function NewsEditor({ draft, setDraft, onPhotoChange, onSave, onCancel }: { draft: VillageNewsArticle; setDraft: (article: VillageNewsArticle) => void; onPhotoChange: (event: ChangeEvent<HTMLInputElement>) => void; onSave: () => void; onCancel: () => void }) {
  return <section className="rounded-[24px] border border-[#dcd3bc] bg-white p-6 shadow-[0_10px_30px_rgba(74,94,42,.08)]"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#4a5e2a]">Kelola Berita</p><h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold">{draft.slug ? "Edit Artikel" : "Tambah Artikel"}</h2><div className="mt-6 grid gap-4 [&_input]:mt-2 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#dcd3bc] [&_input]:p-3 [&_textarea]:mt-2 [&_textarea]:w-full [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-[#dcd3bc] [&_textarea]:p-3 md:grid-cols-2"><label className="text-sm font-bold">Judul<input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label><label className="text-sm font-bold">Kategori<input value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} /></label><label className="text-sm font-bold">Tanggal<input type="date" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} /></label><label className="text-sm font-bold">Penulis<input value={draft.author} onChange={(e) => setDraft({ ...draft, author: e.target.value })} /></label><label className="text-sm font-bold md:col-span-2">Ringkasan<textarea rows={3} value={draft.excerpt} onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} /></label><label className="text-sm font-bold md:col-span-2">Isi artikel <span className="font-normal text-[#6b715c]">(pisahkan paragraf dengan satu baris kosong)</span><textarea rows={10} value={draft.content.join("\n\n")} onChange={(e) => setDraft({ ...draft, content: e.target.value.split(/\n\s*\n/) })} /></label><label className="text-sm font-bold">Unggah foto<input type="file" accept="image/*" onChange={onPhotoChange} /></label><label className="text-sm font-bold">atau URL foto<input value={draft.imageUrl.startsWith("data:") ? "" : draft.imageUrl} placeholder="https://..." onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })} /></label><label className="text-sm font-bold md:col-span-2">Keterangan foto<input value={draft.imageAlt} onChange={(e) => setDraft({ ...draft, imageAlt: e.target.value })} /></label></div><img src={draft.imageUrl} alt="Pratinjau foto artikel" className="mt-6 h-48 w-full rounded-xl object-cover" /><div className="mt-6 flex gap-3"><button onClick={onSave} className="rounded-xl bg-[#4a5e2a] px-4 py-3 text-sm font-bold text-white">Simpan Artikel</button><button onClick={onCancel} className="rounded-xl border border-[#4a5e2a] px-4 py-3 text-sm font-bold text-[#4a5e2a]">Batal</button></div></section>;
}
