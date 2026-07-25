"use client";

import { adminDataSources, buildMonthGrid, formatDisplayDate, formatIsoDate, formatMonthLabel, groupEventsByDate, isSameDay, type VillageEvent } from "@/lib/village-data";
import { useMemo, useState } from "react";

const weekdayLabels = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const eventTone: Record<VillageEvent["type"], { dot: string; badge: string }> = {
  Pernikahan: { dot: "bg-[#4a5e2a]", badge: "bg-[#c8d6aa] text-[#2b301f]" },
  Kelahiran: { dot: "bg-[#4a5e2a]", badge: "bg-[#c8d6aa] text-[#2b301f]" },
  Kematian: { dot: "bg-[#c65b43]", badge: "bg-[#f4e9d7] text-[#8d3d2a]" },
  "Perpindahan Keluar": { dot: "bg-[#d98a2b]", badge: "bg-[#fff1d6] text-[#825116]" },
  "Warga Baru": { dot: "bg-[#4a5e2a]", badge: "bg-[#c8d6aa] text-[#2b301f]" },
};

export function CalendarView({ events, isAdmin }: { events: VillageEvent[]; isAdmin: boolean }) {
  const [selectedDate, setSelectedDate] = useState(() => formatIsoDate(new Date()));
  const [monthAnchor, setMonthAnchor] = useState(() => new Date());
  const monthCells = useMemo(() => buildMonthGrid(monthAnchor), [monthAnchor]);
  const groupedEvents = useMemo(() => groupEventsByDate(events), [events]);
  const selectedEvents = groupedEvents[selectedDate] ?? [];
  const moveMonth = (offset: number) => setMonthAnchor((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));

  return (
    <section aria-labelledby="calendar-title" className="grid gap-6 xl:grid-cols-[1.55fr_0.8fr]">
      <div className="rounded-[24px] border border-[#dcd3bc] bg-white p-4 shadow-[0_10px_30px_rgba(74,94,42,0.08)] sm:p-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4a5e2a]">Fitur Utama</p>
            <h2 id="calendar-title" className="mt-2 font-[family-name:var(--font-heading)] text-4xl font-bold text-[#2b301f]">Kalender Digital</h2>
            <p className="mt-2 max-w-xl leading-7 text-[#6b715c]">Pilih tanggal untuk melihat detail peristiwa kependudukan yang tercatat.</p>
          </div>
          {isAdmin ? (
          <div className="w-full max-w-md rounded-xl border border-[#dcd3bc] bg-white px-5 py-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-[#4a5e2a]">Kelola Data</p>
            <div className="flex flex-col">
              {adminDataSources.map((source, index) => (
                <div
                  key={source.label}
                  className={`flex items-center justify-between gap-3 py-2.5 ${
                    index !== adminDataSources.length - 1 ? "border-b border-[#eee6d3]" : ""
                  }`}
                >
                  <span className="text-sm text-[#2b301f]">{source.label}</span>
                  <div className="flex shrink-0 gap-2">
                    
                      <a href={source.formUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-[#4a5e2a] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#38471f]"
                    >
                      Input
                    </a>
                    
                      <a href={source.spreadsheetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-[#c9c2ab] px-3 py-1.5 text-xs font-semibold text-[#4a5e2a] transition hover:bg-[#f4e9d7]"
                    >
                      Edit
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        </div>
        <div className="mt-7 rounded-2xl bg-[#f4e9d7] p-3 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <button onClick={() => moveMonth(-1)} aria-label="Bulan sebelumnya" className="rounded-xl border border-[#dcd3bc] bg-white px-3 py-2 font-bold text-[#4a5e2a] transition hover:bg-[#c8d6aa]">‹</button>
            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#2b301f] sm:text-2xl">{formatMonthLabel(monthAnchor)}</h3>
            <button onClick={() => moveMonth(1)} aria-label="Bulan berikutnya" className="rounded-xl border border-[#dcd3bc] bg-white px-3 py-2 font-bold text-[#4a5e2a] transition hover:bg-[#c8d6aa]">›</button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wide text-[#6b715c] sm:gap-2 sm:text-xs">
            {weekdayLabels.map((label) => <div key={label} className="py-2">{label}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {monthCells.map((cell) => {
              const cellEvents = cell.isoDate ? groupedEvents[cell.isoDate] ?? [] : [];
              const selected = cell.isoDate === selectedDate;
              return (
                <button
                  key={cell.isoDate ?? `empty-${cell.label}`}
                  type="button"
                  disabled={!cell.isoDate}
                  onClick={() => cell.isoDate && setSelectedDate(cell.isoDate)}
                  aria-label={cell.isoDate ? `${formatDisplayDate(cell.isoDate)}, ${cellEvents.length} peristiwa` : undefined}
                  className={`min-h-14 rounded-xl p-1.5 text-left transition focus-visible:outline-2 focus-visible:outline-[#4a5e2a] sm:min-h-20 sm:p-2 ${cell.inCurrentMonth ? "bg-white hover:bg-[#c8d6aa]" : "bg-white/45 text-[#6b715c]"} ${selected ? "bg-[#4a5e2a] text-white hover:bg-[#4a5e2a]" : "text-[#2b301f]"}`}
                >
                  <span className={`text-xs font-bold sm:text-sm ${!selected && cell.isoDate && isSameDay(cell.isoDate, new Date()) ? "text-[#4a5e2a] underline" : ""}`}>{cell.label}</span>
                  {cellEvents.length ? (
                    <span className="mt-2 flex flex-wrap gap-1" aria-hidden="true">
                      {[...new Set(cellEvents.map((item) => item.type))].slice(0, 3).map((type) => (
                        <i key={type} className={`h-1.5 w-1.5 rounded-full ${selected ? "bg-white" : eventTone[type].dot}`} />
                      ))}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#6b715c]">
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#4a5e2a]" /> Kelahiran & warga baru</span>
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#c65b43]" /> Kematian</span>
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#d98a2b]" /> Perpindahan</span>
        </div>
      </div>
      <aside className="rounded-[24px] border border-[#dcd3bc] bg-white p-5 shadow-[0_10px_30px_rgba(74,94,42,0.08)] sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4a5e2a]">Detail Tanggal</p>
        <h3 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#2b301f]">{formatDisplayDate(selectedDate)}</h3>
        <p className="mt-3 text-sm leading-6 text-[#6b715c]">{selectedEvents.length ? "Berikut peristiwa yang dicatat pada tanggal ini." : "Belum ada peristiwa kependudukan pada tanggal ini."}</p>
        <div className="mt-6 space-y-3">
          {selectedEvents.map((event) => (
            <article key={event.id} className="rounded-2xl border border-[#dcd3bc] bg-[#fdfbf6] p-4">
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${eventTone[event.type].badge}`}>{event.type}</span>
              <h4 className="mt-3 font-semibold text-[#2b301f]">{event.name}</h4>
              <p className="mt-1 text-sm leading-6 text-[#6b715c]">{event.note}</p>
            </article>
          ))}
        </div>
      </aside>
    </section>
  );
}