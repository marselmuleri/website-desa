"use client";

import { CalendarView } from "@/components/calendar-view";
import { useAppState } from "@/components/app-provider";

export function HomePage() {
  const { events, isAdmin, profile } = useAppState();
  return <div className="space-y-12">
    <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="inline-flex rounded-full bg-[#f4e9d7] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4a5e2a]">Website Resmi Desa Sambilawang</p>
        <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-heading)] text-5xl font-bold leading-[1.08] text-[#2b301f] sm:text-5xl">Kalender digital untuk pendataan penduduk yang lebih tertib.</h1>
        <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-[#6b715c] sm:text-lg">{profile.tagline} Temukan catatan kelahiran, kematian, perpindahan, dan warga baru berdasarkan tanggal.</p>
      </div>
      <div className="overflow-hidden rounded-[24px] bg-[#c8d6aa]">
        <img
          src="/images/Sambilawang.jpeg"
          alt="Pemandangan Desa Sambilawang"
          className="h-full w-full object-cover"
        />
      </div>
    </section>
    <CalendarView events={events} isAdmin={isAdmin} />
  </div>;
}
