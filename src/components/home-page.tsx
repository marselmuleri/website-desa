"use client";

import { CalendarView } from "@/components/calendar-view";
import { useAppState } from "@/components/app-provider";

export function HomePage() {
  const { events, isAdmin, profile } = useAppState();
  return <div className="space-y-12">
    <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="inline-flex rounded-full bg-[#f4e9d7] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4a5e2a]">Website Resmi Desa Sambilawang</p>
        <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-heading)] text-5xl font-bold leading-[1.08] text-[#2b301f] sm:text-6xl">Kalender digital untuk pendataan penduduk yang lebih tertib.</h1>
        <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-[#6b715c] sm:text-lg">{profile.tagline} Temukan catatan kelahiran, kematian, perpindahan, dan warga baru berdasarkan tanggal.</p>
      </div>
      <div className="rounded-[24px] bg-[#c8d6aa] p-7 sm:p-10">
        <p className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#4a5e2a]">Data dalam satu tanggalan.</p>
        <p className="mt-3 leading-7 text-[#2b301f]">Kalender menjadi pusat informasi agar perangkat desa dan warga dapat melihat peristiwa kependudukan secara mudah dan terorganisir.</p>
        <div className="mt-7 grid grid-cols-2 gap-3 text-sm"><div className="rounded-2xl bg-[#fdfbf6] p-4"><b className="block text-2xl text-[#4a5e2a]">{events.length}</b><span className="text-[#6b715c]">data tercatat</span></div><div className="rounded-2xl bg-[#fdfbf6] p-4"><b className="block text-2xl text-[#4a5e2a]">4</b><span className="text-[#6b715c]">jenis peristiwa</span></div></div>
      </div>
    </section>
    <CalendarView events={events} isAdmin={isAdmin} />
  </div>;
}
