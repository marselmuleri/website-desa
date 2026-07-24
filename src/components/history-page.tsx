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
    setNotice("Sejarah desa berhasil diperbarui.");
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <article>
        <p className="text-sm font-semibold text-primary/70">Sejarah Desa</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-primary font-serif">{history.title}</h1>
        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-base font-semibold text-on-surface">Sejarah Singkat</h2>
            <p className="mt-2 leading-7 text-on-surface/70 whitespace-pre-line">{history.story}</p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-on-surface">Perkembangan Desa</h2>
            <p className="mt-2 leading-7 text-on-surface/70 whitespace-pre-line">{history.development}</p>
          </section>
        </div>
      </article>

      {isAdmin ? (
        <aside>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-primary font-serif">Edit Sejarah Desa</h2>
            <button
              type="button"
              onClick={isEditing ? () => setIsEditing(false) : startEdit}
              className="rounded-sm bg-secondary px-3 py-1.5 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
            >
              {isEditing ? "Batal" : "Edit"}
            </button>
          </div>

          {isEditing ? (
            <div className="mt-4 space-y-4">
              <Field label="Judul">
                <input
                  value={draft.title}
                  onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Sejarah Singkat">
                <textarea
                  value={draft.story}
                  onChange={(event) => setDraft({ ...draft, story: event.target.value })}
                  rows={6}
                  className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Perkembangan Desa">
                <textarea
                  value={draft.development}
                  onChange={(event) => setDraft({ ...draft, development: event.target.value })}
                  rows={6}
                  className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <button
                type="button"
                onClick={saveChanges}
                className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
              >
                Simpan Perubahan
              </button>
            </div>
          ) : (
            <p className="mt-4 text-sm leading-7 text-on-surface/60">
              Admin dapat memperbarui sejarah desa tanpa menulis ulang kode program.
            </p>
          )}

          {notice ? (
            <p className="mt-4 bg-secondary px-3 py-2 text-sm text-on-secondary">
              {notice}
            </p>
          ) : null}
        </aside>
      ) : null}
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-on-surface/80">{label}</span>
      {children}
    </label>
  );
}