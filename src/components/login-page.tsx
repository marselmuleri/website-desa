import Link from "next/link";
import type { ReactNode } from "react";

export function LoginPage({ error }: { error?: string }) {
  return (
    <section className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
      <div className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">Login Admin</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">Masuk untuk mengelola data kependudukan.</h1>
        <p className="mt-4 leading-7 text-slate-300">
          Login diproses lewat server agar tetap bekerja saat diakses dari alamat IP jaringan lokal.
        </p>

        <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5 text-sm leading-7 text-slate-300">
          <p className="font-semibold text-white">Akun demo</p>
          <p className="mt-2">Username: admin</p>
          <p>Password: desa123</p>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5 text-sm leading-7 text-slate-300">
          <p className="font-semibold text-white">Catatan akses</p>
          <p className="mt-2">Setelah berhasil login, browser akan kembali ke homepage kalender dengan status admin aktif.</p>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
        <form className="space-y-4" action="/api/auth/login" method="post">
          <Field label="Username">
            <input
              name="username"
              defaultValue="admin"
              autoComplete="username"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
            />
          </Field>
          <Field label="Password">
            <input
              name="password"
              type="password"
              defaultValue="desa123"
              autoComplete="current-password"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
            />
          </Field>

          {error ? (
            <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Masuk sebagai Admin
          </button>
        </form>

        <div className="mt-4 text-sm text-slate-400">
          <Link href="/" className="text-emerald-300 hover:text-emerald-200">
            Kembali ke kalender
          </Link>
        </div>
      </div>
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
