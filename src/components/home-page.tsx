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
    <div className="space-y-8">
      <section>
        <p className="text-sm font-semibold text-primary/70">
          {profile.name}
        </p>
        <h1 className="mt-2 max-w-3xl text-5xl font-bold tracking-tight text-primary sm:text-6xl font-serif">
          Kalender digital penduduk untuk membaca kejadian penting berdasarkan tanggal.
        </h1>
        <p className="mt-3 max-w-2xl text-xl font-medium leading-8 text-on-surface/70">
          {profile.tagline}
        </p>
      </section>

      {/* <div className="grid gap-4 sm:grid-cols-3"> */}
      {/*   <div className="rounded-xl border border-border bg-surface p-5"> */}
      {/*     <p className="text-xs font-semibold text-on-surface/50">Total entri</p> */}
      {/*     <p className="mt-2 text-3xl font-semibold text-primary">{totalEvents}</p> */}
      {/*     <p className="mt-1 text-sm text-on-surface/60">Data penduduk pada kalender.</p> */}
      {/*   </div> */}
      {/*   <div className="rounded-xl border border-border bg-surface p-5"> */}
      {/*     <p className="text-xs font-semibold text-on-surface/50">Jenis kejadian</p> */}
      {/*     <p className="mt-2 text-3xl font-semibold text-primary">{activeEventTypes}</p> */}
      {/*     <p className="mt-1 text-sm text-on-surface/60">Kelahiran, kematian, perpindahan, warga baru.</p> */}
      {/*   </div> */}
      {/*   <div className="rounded-xl border border-border bg-surface p-5"> */}
      {/*     <p className="text-xs font-semibold text-on-surface/50">Tercatat ke depan</p> */}
      {/*     <p className="mt-2 text-3xl font-semibold text-primary">{upcomingEvents}</p> */}
      {/*     <p className="mt-1 text-sm text-on-surface/60">Entri pada tanggal setelah hari ini.</p> */}
      {/*   </div> */}
      {/* </div> */}

      <CalendarView events={events} isAdmin={isAdmin} />

      <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary px-5 py-4">
        <p className="text-sm font-semibold text-on-secondary">
          Admin mencatat data lewat Google Form, warga cukup melihat kalender.
        </p>
        <a
          href={googleFormUrl}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
        >
          Buka Form Input
        </a>
      </div>
    </div>
  );
}
