"use client";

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
  const { isAdmin, profile } = useAppState();

  return (
    <div className="flex min-h-screen flex-col bg-[#fdfbf6] text-[#2b301f]">
      <header className="sticky top-0 z-20 border-b border-[#38471f]/30 bg-[#4a5e2a] text-white shadow-sm">
        <div className="mx-auto flex min-h-18 w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-3 lg:px-16">
          <Link href="/" className="shrink-0">
            <span className="block font-[family-name:var(--font-heading)] text-xl font-bold leading-none">{profile.name}</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.17em] text-[#f4e9d7]">Kalender Penduduk Digital</span>
          </Link>
          <nav aria-label="Navigasi utama" className="order-3 flex w-full items-center gap-1 overflow-x-auto pb-1 text-sm font-bold sm:order-none sm:w-auto sm:pb-0">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={`whitespace-nowrap rounded-lg px-3 py-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${pathname === item.href ? "bg-[#c8d6aa] text-[#2b301f]" : "hover:bg-white/15"}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          {isAdmin ? (
            <form action="/api/auth/logout" method="post"><button className="rounded-full border border-white px-4 py-2 text-sm font-bold transition hover:bg-white hover:text-[#4a5e2a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Logout</button></form>
          ) : (
            <Link href="/login" className="rounded-full border border-white px-4 py-2 text-sm font-bold transition hover:bg-white hover:text-[#4a5e2a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Login Admin</Link>
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-6 py-10 lg:px-16 lg:py-16">{children}</main>
      <footer className="bg-[#38471f] text-[#f4e9d7]">
        <div className="mx-auto grid w-full max-w-[1280px] gap-5 px-6 py-8 text-sm lg:grid-cols-[1.4fr_1fr] lg:px-16">
          <div><p className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">{profile.name}</p><p className="mt-2 max-w-xl leading-6">Sistem informasi pendataan penduduk berbasis kalender digital untuk pelayanan desa yang lebih tertib.</p></div>
          <p className="self-end text-left text-xs text-[#c8d6aa] lg:text-right">© {new Date().getFullYear()} Pemerintah Desa Sambilawang. Akses pengelolaan hanya untuk admin.</p>
        </div>
      </footer>
    </div>
  );
}
