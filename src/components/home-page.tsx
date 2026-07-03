"use client";

import { CalendarView } from "@/components/calendar-view";
import { useAppState } from "@/components/app-provider";
import { formatIsoDate, googleFormUrl } from "@/lib/village-data";

export function HomePage() {
  const { events, isAdmin, profile } = useAppState();
  const todayIso = formatIsoDate(new Date());

  const totalEvents = events.length;
  const activeEventTypes = new Set(events.map((event) => event.type)).size;
  const upcomingEvents = events.filter((event) => event.date >= todayIso).length;

  return (
    <div className="space-y-6">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300/80">
            {profile.name}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Kalender digital penduduk untuk membaca kejadian penting berdasarkan tanggal.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
            {profile.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
            Website ini memusatkan data penduduk, profil desa, dan sejarah desa pada satu halaman kerja yang langsung terbuka saat situs diakses.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <article className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Total entri</p>
            <p className="mt-3 text-3xl font-semibold text-white">{totalEvents}</p>
            <p className="mt-2 text-sm text-slate-300">Data penduduk yang tersedia pada kalender.</p>
          </article>
          <article className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Jenis kejadian</p>
            <p className="mt-3 text-3xl font-semibold text-white">{activeEventTypes}</p>
            <p className="mt-2 text-sm text-slate-300">Kelahiran, kematian, perpindahan, dan warga baru.</p>
          </article>
          <article className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Tercatat ke depan</p>
            <p className="mt-3 text-3xl font-semibold text-white">{upcomingEvents}</p>
            <p className="mt-2 text-sm text-slate-300">Entri yang masih berada di tanggal setelah hari ini.</p>
          </article>
        </div>
      </section>

      <div className="rounded-[2rem] border border-white/10 bg-white/7 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-4 rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-300/80">Akses cepat</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Admin mencatat data lewat Google Form, warga cukup melihat kalender.</h2>
          </div>
          <a
            href={googleFormUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Buka Form Input
          </a>
        </div>
      </div>

      <CalendarView events={events} isAdmin={isAdmin} />
    </div>
  );
}
