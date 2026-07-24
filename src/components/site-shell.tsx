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
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-semibold text-on-primary">
            Kalender Digital Desa
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-secondary text-on-secondary"
                      : "text-on-primary/75 hover:bg-secondary hover:text-on-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {isAdmin ? (
              <>
                <span className="hidden rounded-md bg-secondary px-2 py-1 text-xs font-semibold text-on-secondary sm:inline">
                  Admin
                </span>
                <form action="/api/auth/logout" method="post">
                  <button
                    type="submit"
                    className="group rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
                  >
                    <span className="inline-flex items-center gap-1">
                      <span className="text-base">👤</span>
                      <span className="overflow-hidden whitespace-nowrap transition-all duration-300 max-w-0 group-hover:max-w-16">Logout</span>
                    </span>
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/login"
                className="group rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
              >
                <span className="inline-flex items-center gap-1">
                  <span className="text-base">👤</span>
                  <span className="overflow-hidden whitespace-nowrap transition-all duration-300 max-w-0 group-hover:max-w-12">Login</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-border bg-primary py-6">
        <p className="text-center text-sm text-on-primary/60">
          Sistem Pendataan Penduduk Desa
        </p>
      </footer>
    </div>
  );
}