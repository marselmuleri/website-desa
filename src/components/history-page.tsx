"use client";

import Image from "next/image";
import { useState } from "react";
import { useAppState } from "@/components/app-provider";

export function HistoryPage() {
  const { isAdmin, history, updateHistory } = useAppState();
  const [draft, setDraft] = useState(history);
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");

  return (
    <section className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
      <aside className="overflow-hidden rounded-[24px] bg-[#4a5e2a] text-white">
        <div className="p-7">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#c8d6aa]">
            Jejak Desa
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-5xl font-bold leading-tight">
            Sejarah yang menjaga arah masa depan.
          </h1>
          <p className="mt-5 leading-7 text-[#f4e9d7]">
            Halaman ini menyimpan narasi desa dan perkembangannya sebagai informasi pendukung kalender digital.
          </p>
        </div>
        <figure className="relative aspect-[4/3]">
          <Image
            src="/pemandangan desa.jpeg"
            alt="Pemandangan persawahan Desa Sambilawang saat matahari terbenam"
            fill
            sizes="(max-width: 1024px) 100vw, 35vw"
            className="object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-5 pb-4 pt-12 text-sm font-medium text-white">
            Pemandangan Desa Sambilawang
          </figcaption>
        </figure>
      </aside>

      <article>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#4a5e2a]">Sejarah Desa</p>
        <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl font-bold">
          {history.title}
        </h2>
        <div className="mt-7 space-y-5">
          <div className="rounded-[24px] border border-[#dcd3bc] bg-white p-6">
            <h3 className="text-xl font-bold text-[#4a5e2a]">Sejarah Singkat</h3>
            <p className="mt-3 whitespace-pre-line leading-7 text-[#6b715c]">{history.story}</p>
          </div>
          <div className="rounded-[24px] border border-[#dcd3bc] bg-[#f4e9d7] p-6">
            <h3 className="text-xl font-bold text-[#4a5e2a]">Perkembangan Desa</h3>
            <p className="mt-3 whitespace-pre-line leading-7 text-[#2b301f]">{history.development}</p>
          </div>
        </div>

        {isAdmin && (
          <div className="mt-6 rounded-[24px] border border-[#dcd3bc] bg-white p-6">
            <button
              onClick={() => {
                setDraft(history);
                setEditing(!editing);
              }}
              className="rounded-xl bg-[#4a5e2a] px-4 py-3 text-sm font-bold text-white"
            >
              {editing ? "Tutup Edit" : "✎ Edit Sejarah"}
            </button>
            {editing && (
              <div className="mt-5 space-y-4 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#dcd3bc] [&_input]:p-3 [&_textarea]:w-full [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-[#dcd3bc] [&_textarea]:p-3">
                <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
                <textarea rows={6} value={draft.story} onChange={(e) => setDraft({ ...draft, story: e.target.value })} />
                <textarea rows={6} value={draft.development} onChange={(e) => setDraft({ ...draft, development: e.target.value })} />
                <button
                  onClick={() => {
                    updateHistory(draft);
                    setEditing(false);
                    setNotice("Sejarah desa berhasil disimpan.");
                  }}
                  className="rounded-xl bg-[#4a5e2a] px-4 py-3 text-sm font-bold text-white"
                >
                  Simpan Perubahan
                </button>
              </div>
            )}
            {notice && <p className="mt-4 rounded-xl bg-[#c8d6aa] p-3 text-sm">{notice}</p>}
          </div>
        )}
      </article>
    </section>
  );
}
