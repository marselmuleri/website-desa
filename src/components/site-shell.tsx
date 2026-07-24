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
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-border bg-primary">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-on-primary/70">
              Sistem Pendataan Penduduk Desa
            </p>
            <Link href="/" className="mt-1 block text-xl font-semibold tracking-tight text-on-primary">
              Kalender Digital Desa
            </Link>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-secondary text-on-secondary"
                      : "text-on-primary/80 hover:bg-secondary hover:text-on-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {isAdmin ? (
              <div className="hidden items-center gap-2 rounded-md border border-on-primary/20 bg-secondary px-3 py-2 text-xs font-semibold text-on-secondary sm:flex">
                Mode admin aktif
              </div>
            ) : (
              <div className="hidden items-center gap-2 rounded-md border border-on-primary/20 bg-surface px-3 py-2 text-xs font-medium text-on-surface sm:flex">
                Akses publik
              </div>
            )}

            {isAdmin ? (
              <form action="/api/auth/logout" method="post">
                <button
                  type="submit"
                  className="rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
                >
                  Logout
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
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

      <footer className="border-t border-on-primary/20 bg-primary">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-on-primary/80 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>
            Dibangun untuk mendukung pendataan berbasis kalender dan memudahkan warga mengakses informasi kependudukan.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={googleFormUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-on-primary/30 px-4 py-2 transition hover:bg-surface hover:text-on-surface"
            >
              Google Form Input Data
            </a>
            <a
              href={googleSpreadsheetUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-on-primary/30 px-4 py-2 transition hover:bg-surface hover:text-on-surface"
            >
              Spreadsheet Data
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}