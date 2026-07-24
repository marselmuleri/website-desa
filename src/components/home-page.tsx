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
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-primary/70 font-semibold">
            {profile.name}
          </p>
          <h1 className="mt-3 max-w-3xl text-5xl font-bold tracking-tight text-primary sm:text-6xl font-serif">
            Kalender digital penduduk untuk membaca kejadian penting berdasarkan tanggal.
          </h1>
          <p className="mt-4 max-w-3xl text-xl font-medium leading-8 text-on-surface/80">
            {profile.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-on-surface/60">
            Website ini memusatkan data penduduk, profil desa, dan sejarah desa pada satu halaman kerja yang langsung terbuka saat situs diakses.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <article className="rounded-xl border border-border bg-surface p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-on-surface/50 font-semibold">Total entri</p>
            <p className="mt-3 text-3xl font-semibold text-primary">{totalEvents}</p>
            <p className="mt-2 text-sm text-on-surface/60">Data penduduk yang tersedia pada kalender.</p>
          </article>
          <article className="rounded-xl border border-border bg-surface p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-on-surface/50 font-semibold">Jenis kejadian</p>
            <p className="mt-3 text-3xl font-semibold text-primary">{activeEventTypes}</p>
            <p className="mt-2 text-sm text-on-surface/60">Kelahiran, kematian, perpindahan, dan warga baru.</p>
          </article>
          <article className="rounded-xl border border-border bg-surface p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-on-surface/50 font-semibold">Tercatat ke depan</p>
            <p className="mt-3 text-3xl font-semibold text-primary">{upcomingEvents}</p>
            <p className="mt-2 text-sm text-on-surface/60">Entri yang masih berada di tanggal setelah hari ini.</p>
          </article>
        </div>
      </section>

      <div className="rounded-2xl border border-border bg-secondary p-4 sm:p-6">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-primary/70 font-semibold">Akses cepat</p>
            <h2 className="mt-2 text-xl font-semibold text-on-secondary">Admin mencatat data lewat Google Form, warga cukup melihat kalender.</h2>
          </div>
          <a
            href={googleFormUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
          >
            Buka Form Input
          </a>
        </div>
      </div>

      <CalendarView events={events} isAdmin={isAdmin} />
    </div>
  );
}