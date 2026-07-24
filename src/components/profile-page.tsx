"use client";

import { useAppState } from "@/components/app-provider";
import { useState, type ReactNode } from "react";

export function ProfilePage() {
  const { isAdmin, profile, updateProfile } = useAppState();
  const [draft, setDraft] = useState(profile);
  const [isEditing, setIsEditing] = useState(false);
  const [notice, setNotice] = useState("");

  const startEdit = () => {
    setDraft(profile);
    setIsEditing(true);
    setNotice("");
  };

  const saveChanges = () => {
    updateProfile(draft);
    setIsEditing(false);
    setNotice("Profil desa berhasil disimpan.");
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <article>
        <p className="text-sm font-semibold text-primary/70">Profil Desa</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-primary font-serif">{profile.name}</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-on-surface/70">{profile.tagline}</p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-base font-semibold text-on-surface">Deskripsi Singkat</h2>
            <p className="mt-2 leading-7 text-on-surface/70">{profile.description}</p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-on-surface">Profil Desa</h2>
            <p className="mt-2 leading-7 text-on-surface/70 whitespace-pre-line">{profile.profile}</p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-on-surface">Visi dan Misi</h2>
            <p className="mt-2 leading-7 text-on-surface/70 whitespace-pre-line">{profile.visionMission}</p>
          </section>
        </div>
      </article>

      {isAdmin ? (
        <aside>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-primary font-serif">Edit Profil Desa</h2>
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
              <Field label="Nama Desa">
                <input
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Tagline">
                <textarea
                  value={draft.tagline}
                  onChange={(event) => setDraft({ ...draft, tagline: event.target.value })}
                  rows={2}
                  className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Deskripsi Singkat">
                <textarea
                  value={draft.description}
                  onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                  rows={4}
                  className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Profil Desa">
                <textarea
                  value={draft.profile}
                  onChange={(event) => setDraft({ ...draft, profile: event.target.value })}
                  rows={5}
                  className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Visi dan Misi">
                <textarea
                  value={draft.visionMission}
                  onChange={(event) => setDraft({ ...draft, visionMission: event.target.value })}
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
              Admin dapat mengubah profil tanpa menyentuh source code.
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