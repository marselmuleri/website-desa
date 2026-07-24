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
      <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-primary/70 font-semibold">Sejarah Desa</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-primary font-serif">{history.title}</h1>
        <div className="mt-8 space-y-6">
          <div className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-semibold text-on-surface">Sejarah Singkat</h2>
            <p className="mt-3 leading-7 text-on-surface/70 whitespace-pre-line">{history.story}</p>
          </div>
          <div className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-semibold text-on-surface">Perkembangan Desa</h2>
            <p className="mt-3 leading-7 text-on-surface/70 whitespace-pre-line">{history.development}</p>
          </div>
        </div>
      </article>

      <aside className="space-y-6">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-primary/70 font-semibold">Kelola Konten</p>
              <h2 className="mt-2 text-2xl font-bold text-primary font-serif">Edit Sejarah Desa</h2>
            </div>
            {isAdmin ? (
              <button
                type="button"
                onClick={isEditing ? () => setIsEditing(false) : startEdit}
                className="rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
              >
                {isEditing ? "Batal" : "Edit"}
              </button>
            ) : null}
          </div>

          {!isAdmin ? (
            <div className="mt-6 rounded-xl border border-dashed border-border bg-surface-hover p-5 text-sm leading-7 text-on-surface/60">
              Login sebagai admin untuk memperbarui sejarah desa langsung dari website.
            </div>
          ) : isEditing ? (
            <div className="mt-6 space-y-4">
              <Field label="Judul">
                <input
                  value={draft.title}
                  onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Sejarah Singkat">
                <textarea
                  value={draft.story}
                  onChange={(event) => setDraft({ ...draft, story: event.target.value })}
                  rows={6}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Perkembangan Desa">
                <textarea
                  value={draft.development}
                  onChange={(event) => setDraft({ ...draft, development: event.target.value })}
                  rows={6}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <button
                type="button"
                onClick={saveChanges}
                className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
              >
                Simpan Perubahan
              </button>
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-border bg-surface-hover p-5 text-sm leading-7 text-on-surface/60">
              Admin dapat memperbarui sejarah desa tanpa menulis ulang kode program.
            </div>
          )}

          {notice ? (
            <p className="mt-4 rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-on-secondary">
              {notice}
            </p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-primary/70 font-semibold">Fungsi Halaman</p>
          <p className="mt-3 leading-7 text-on-surface/70">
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
      <span className="text-sm font-medium text-on-surface/80">{label}</span>
      {children}
    </label>
  );
}