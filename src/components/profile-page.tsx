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
      <article className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">Profil Desa</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">{profile.name}</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-300">{profile.tagline}</p>

        <div className="mt-8 space-y-6">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <h2 className="text-lg font-semibold text-white">Deskripsi Singkat</h2>
            <p className="mt-3 leading-7 text-slate-300">{profile.description}</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <h2 className="text-lg font-semibold text-white">Profil Desa</h2>
            <p className="mt-3 leading-7 text-slate-300 whitespace-pre-line">{profile.profile}</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <h2 className="text-lg font-semibold text-white">Visi dan Misi</h2>
            <p className="mt-3 leading-7 text-slate-300 whitespace-pre-line">{profile.visionMission}</p>
          </div>
        </div>
      </article>

      <aside className="space-y-6">
        <div className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-amber-300/80">Kelola Konten</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Edit Profil Desa</h2>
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
              Login sebagai admin untuk mengubah isi profil desa langsung dari website.
            </div>
          ) : isEditing ? (
            <div className="mt-6 space-y-4">
              <Field label="Nama Desa">
                <input
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400/40"
                />
              </Field>
              <Field label="Tagline">
                <textarea
                  value={draft.tagline}
                  onChange={(event) => setDraft({ ...draft, tagline: event.target.value })}
                  rows={2}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
                />
              </Field>
              <Field label="Deskripsi Singkat">
                <textarea
                  value={draft.description}
                  onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                  rows={4}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
                />
              </Field>
              <Field label="Profil Desa">
                <textarea
                  value={draft.profile}
                  onChange={(event) => setDraft({ ...draft, profile: event.target.value })}
                  rows={5}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
                />
              </Field>
              <Field label="Visi dan Misi">
                <textarea
                  value={draft.visionMission}
                  onChange={(event) => setDraft({ ...draft, visionMission: event.target.value })}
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
              Admin dapat menekan tombol edit untuk mengubah profil tanpa menyentuh source code.
            </div>
          )}

          {notice ? (
            <p className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
              {notice}
            </p>
          ) : null}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.25em] text-sky-300/80">Catatan</p>
          <p className="mt-3 leading-7 text-slate-300">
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
      <span className="text-sm font-medium text-slate-200">{label}</span>
      {children}
    </label>
  );
}
