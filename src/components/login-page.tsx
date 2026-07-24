import Link from "next/link";
import type { ReactNode } from "react";

export function LoginPage({ error }: { error?: string }) {
  return (
    <section className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-primary/70 font-semibold">Login Admin</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-primary font-serif">Masuk untuk mengelola data kependudukan.</h1>
        <p className="mt-4 leading-7 text-on-surface/70">
          Login diproses lewat server agar tetap bekerja saat diakses dari alamat IP jaringan lokal.
        </p>

        <div className="mt-8 rounded-xl border border-border bg-white p-5 text-sm leading-7 text-on-surface/70">
          <p className="font-semibold text-on-surface">Akun demo</p>
          <p className="mt-2">Username: admin</p>
          <p>Password: desa123</p>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-white p-5 text-sm leading-7 text-on-surface/70">
          <p className="font-semibold text-on-surface">Catatan akses</p>
          <p className="mt-2">Setelah berhasil login, browser akan kembali ke homepage kalender dengan status admin aktif.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <form className="space-y-4" action="/api/auth/login" method="post">
          <Field label="Username">
            <input
              name="username"
              defaultValue="admin"
              autoComplete="username"
              className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
            />
          </Field>
          <Field label="Password">
            <input
              name="password"
              type="password"
              defaultValue="desa123"
              autoComplete="current-password"
              className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-on-surface outline-none placeholder:text-on-surface/40 focus:border-primary"
            />
          </Field>

          {error ? (
            <div className="rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-on-secondary">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-md bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
          >
            Masuk sebagai Admin
          </button>
        </form>

        <div className="mt-4 text-sm text-on-surface/60">
          <Link href="/" className="text-primary hover:text-primary-hover">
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
      <span className="text-sm font-medium text-on-surface/80">{label}</span>
      {children}
    </label>
  );
}