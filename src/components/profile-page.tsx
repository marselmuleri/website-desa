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
    setNotice("Profil desa berhasil disimpan dan langsung ditampilkan kembali.");
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-primary/70 font-semibold">Profil Desa</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-primary font-serif">{profile.name}</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-on-surface/80">{profile.tagline}</p>

        <div className="mt-8 space-y-6">
          <div className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-semibold text-on-surface">Deskripsi Singkat</h2>
            <p className="mt-3 leading-7 text-on-surface/70">{profile.description}</p>
          </div>
          <div className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-semibold text-on-surface">Profil Desa</h2>
            <p className="mt-3 leading-7 text-on-surface/70 whitespace-pre-line">{profile.profile}</p>
          </div>
          <div className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-semibold text-on-surface">Visi dan Misi</h2>
            <p className="mt-3 leading-7 text-on-surface/70 whitespace-pre-line">{profile.visionMission}</p>
          </div>
        </div>
      </article>

      <aside className="space-y-6">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-primary/70 font-semibold">Kelola Konten</p>
              <h2 className="mt-2 text-2xl font-bold text-primary font-serif">Edit Profil Desa</h2>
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
              Login sebagai admin untuk mengubah isi profil desa langsung dari website.
            </div>
          ) : isEditing ? (
            <div className="mt-6 space-y-4">
              <Field label="Nama Desa">
                <input
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Tagline">
                <textarea
                  value={draft.tagline}
                  onChange={(event) => setDraft({ ...draft, tagline: event.target.value })}
                  rows={2}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Deskripsi Singkat">
                <textarea
                  value={draft.description}
                  onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                  rows={4}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Profil Desa">
                <textarea
                  value={draft.profile}
                  onChange={(event) => setDraft({ ...draft, profile: event.target.value })}
                  rows={5}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
                />
              </Field>
              <Field label="Visi dan Misi">
                <textarea
                  value={draft.visionMission}
                  onChange={(event) => setDraft({ ...draft, visionMission: event.target.value })}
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
              Admin dapat menekan tombol edit untuk mengubah profil tanpa menyentuh source code.
            </div>
          )}

          {notice ? (
            <p className="mt-4 rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-on-secondary">
              {notice}
            </p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-primary/70 font-semibold">Catatan</p>
          <p className="mt-3 leading-7 text-on-surface/70">
            Halaman ini sengaja dibuat ringan agar perangkat desa dapat memperbarui deskripsi dan identitas desa langsung dari antarmuka web.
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