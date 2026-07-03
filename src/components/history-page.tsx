"use client";

import { useAppState } from "@/components/app-provider";
import { useState, type ReactNode } from "react";

export function HistoryPage() {
  const { isAdmin, history, updateHistory } = useAppState();
  const [draft, setDraft] = useState(history);
  const [isEditing, setIsEditing] = useState(false);
  const [notice, setNotice] = useState("");

  const startEdit = () => {
    setDraft(history);
    setIsEditing(true);
    setNotice("");
  };

  const saveChanges = () => {
    updateHistory(draft);
    setIsEditing(false);
    setNotice("Sejarah desa berhasil diperbarui dan tampil di halaman ini.");
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <article className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-300/80">Sejarah Desa</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">{history.title}</h1>
        <div className="mt-8 space-y-6">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <h2 className="text-lg font-semibold text-white">Sejarah Singkat</h2>
            <p className="mt-3 leading-7 text-slate-300 whitespace-pre-line">{history.story}</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <h2 className="text-lg font-semibold text-white">Perkembangan Desa</h2>
            <p className="mt-3 leading-7 text-slate-300 whitespace-pre-line">{history.development}</p>
          </div>
        </div>
      </article>

      <aside className="space-y-6">
        <div className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-amber-300/80">Kelola Konten</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Edit Sejarah Desa</h2>
            </div>
            {isAdmin ? (
              <button
                type="button"
                onClick={isEditing ? () => setIsEditing(false) : startEdit}
                className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                {isEditing ? "Batal" : "✏ Edit"}
              </button>
            ) : null}
          </div>

          {!isAdmin ? (
            <div className="mt-6 rounded-[1.5rem] border border-dashed border-white/15 bg-slate-950/50 p-5 text-sm leading-7 text-slate-300">
              Login sebagai admin untuk memperbarui sejarah desa langsung dari website.
            </div>
          ) : isEditing ? (
            <div className="mt-6 space-y-4">
              <Field label="Judul">
                <input
                  value={draft.title}
                  onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
                />
              </Field>
              <Field label="Sejarah Singkat">
                <textarea
                  value={draft.story}
                  onChange={(event) => setDraft({ ...draft, story: event.target.value })}
                  rows={6}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
                />
              </Field>
              <Field label="Perkembangan Desa">
                <textarea
                  value={draft.development}
                  onChange={(event) => setDraft({ ...draft, development: event.target.value })}
                  rows={6}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
                />
              </Field>
              <button
                type="button"
                onClick={saveChanges}
                className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Simpan Perubahan
              </button>
            </div>
          ) : (
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5 text-sm leading-7 text-slate-300">
              Admin dapat memperbarui sejarah desa tanpa menulis ulang kode program.
            </div>
          )}

          {notice ? (
            <p className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
              {notice}
            </p>
          ) : null}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.25em] text-sky-300/80">Fungsi Halaman</p>
          <p className="mt-3 leading-7 text-slate-300">
            Halaman sejarah hanya berperan sebagai informasi tambahan. Fokus utama sistem tetap pada kalender digital penduduk dan akses data berbasis tanggal.
          </p>
        </div>
      </aside>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      {children}
    </label>
  );
}
