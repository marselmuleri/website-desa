"use client";

import { googleFormUrl, googleSpreadsheetUrl } from "@/lib/village-data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useAppState } from "./app-provider";

const navigation = [
  { href: "/", label: "Kalender Digital" },
  { href: "/profil-desa", label: "Profil Desa" },
  { href: "/sejarah-desa", label: "Sejarah Desa" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isAdmin } = useAppState();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.24),_transparent_36%),radial-gradient(circle_at_top_right,_rgba(250,204,21,0.16),_transparent_28%),linear-gradient(180deg,_rgba(7,11,20,1),_rgba(8,15,28,1)_42%,_rgba(10,17,34,1))]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-[linear-gradient(90deg,_rgba(255,255,255,0.05),_transparent_45%,_rgba(255,255,255,0.03))] opacity-40 blur-3xl" />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/80">
              Sistem Pendataan Penduduk Desa
            </p>
            <Link href="/" className="mt-1 block text-xl font-semibold tracking-tight text-white">
              Kalender Digital Desa
            </Link>
          </div>

          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 shadow-lg shadow-black/20 md:flex">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-emerald-400 text-slate-950"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {isAdmin ? (
              <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-200 sm:flex">
                Mode admin aktif
              </div>
            ) : (
              <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 sm:flex">
                Akses publik
              </div>
            )}

            {isAdmin ? (
              <form action="/api/auth/logout" method="post">
                <button
                  type="submit"
                  className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Logout
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-white/10 bg-slate-950/60">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-300 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>
            Dibangun untuk mendukung pendataan berbasis kalender dan memudahkan warga mengakses informasi kependudukan.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={googleFormUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-4 py-2 transition hover:bg-white/10"
            >
              Google Form Input Data
            </a>
            <a
              href={googleSpreadsheetUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-4 py-2 transition hover:bg-white/10"
            >
              Spreadsheet Data
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
