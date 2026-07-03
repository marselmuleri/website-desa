"use client";

import {
  buildMonthGrid,
  formatDisplayDate,
  formatIsoDate,
  formatMonthLabel,
  googleFormUrl,
  googleSpreadsheetUrl,
  groupEventsByDate,
  isSameDay,
  type VillageEvent,
} from "@/lib/village-data";
import { useMemo, useState } from "react";

const weekdayLabels = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

const eventTone: Record<VillageEvent["type"], string> = {
  Kelahiran: "bg-sky-400/15 text-sky-200 ring-sky-400/20",
  Kematian: "bg-rose-400/15 text-rose-200 ring-rose-400/20",
  "Perpindahan Keluar": "bg-amber-400/15 text-amber-200 ring-amber-400/20",
  "Warga Baru": "bg-emerald-400/15 text-emerald-200 ring-emerald-400/20",
};

function todayIso() {
  return formatIsoDate(new Date());
}

export function CalendarView({
  events,
  isAdmin,
}: {
  events: VillageEvent[];
  isAdmin: boolean;
}) {
  const [selectedDate, setSelectedDate] = useState(todayIso());
  const [monthAnchor, setMonthAnchor] = useState(() => new Date());

  const monthCells = useMemo(() => buildMonthGrid(monthAnchor), [monthAnchor]);
  const groupedEvents = useMemo(() => groupEventsByDate(events), [events]);
  const selectedEvents = groupedEvents[selectedDate] ?? [];
  const monthEvents = events.filter((event) => {
    const eventDate = new Date(`${event.date}T00:00:00`);
    return (
      eventDate.getFullYear() === monthAnchor.getFullYear() &&
      eventDate.getMonth() === monthAnchor.getMonth()
    );
  });

  const moveMonth = (offset: number) => {
    setMonthAnchor((current) => {
      const nextMonth = new Date(current);
      nextMonth.setMonth(nextMonth.getMonth() + offset);
      return nextMonth;
    });
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
      <div className="rounded-[2rem] border border-white/10 bg-white/8 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-300/80">
              Kalender Digital
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Pantau peristiwa penduduk berdasarkan tanggal.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Kalender ini memusatkan data kelahiran, kematian, perpindahan keluar, dan warga baru agar perangkat desa dapat membaca kejadian penting dengan cepat.
            </p>
          </div>

          <div className="grid gap-3 sm:min-w-72">
            {isAdmin ? (
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
                Admin dapat menambah data melalui Google Form dan memantau spreadsheet.
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                Warga dapat melihat kalender tanpa login.
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              <a
                href={googleFormUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Input Data
              </a>
              <a
                href={googleSpreadsheetUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Edit Data
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => moveMonth(-1)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Sebelumnya
            </button>
            <h3 className="text-lg font-semibold text-white sm:text-xl">
              {formatMonthLabel(monthAnchor)}
            </h3>
            <button
              type="button"
              onClick={() => moveMonth(1)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Berikutnya
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-400 sm:text-sm">
            {weekdayLabels.map((label) => (
              <div key={label} className="py-2">
                {label}
              </div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-7 gap-2">
            {monthCells.map((cell) => {
              const cellEvents = cell.isoDate ? groupedEvents[cell.isoDate] ?? [] : [];
              const isSelected = cell.isoDate === selectedDate;
              const isToday = cell.isoDate ? isSameDay(cell.isoDate, new Date()) : false;
              const hasEvents = cellEvents.length > 0;

              return (
                <button
                  key={`${cell.isoDate ?? "empty"}-${cell.label}`}
                  type="button"
                  disabled={!cell.isoDate}
                  onClick={() => {
                    if (cell.isoDate) {
                      setSelectedDate(cell.isoDate);
                    }
                  }}
                  className={`group min-h-24 rounded-2xl border p-3 text-left transition ${
                    cell.inCurrentMonth
                      ? "border-white/10 bg-white/5 hover:border-emerald-400/30 hover:bg-white/10"
                      : "border-white/5 bg-white/[0.03] text-slate-500"
                  } ${isSelected ? "ring-2 ring-emerald-400/70" : ""}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        isToday ? "text-amber-300" : "text-white"
                      }`}
                    >
                      {cell.label}
                    </span>
                    {hasEvents ? (
                      <span className="rounded-full bg-emerald-400 px-2 py-0.5 text-[11px] font-semibold text-slate-950">
                        {cellEvents.length}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cellEvents.slice(0, 3).map((event) => (
                      <span
                        key={event.id}
                        className={`rounded-full px-2 py-1 text-[10px] font-semibold ring-1 ${eventTone[event.type]}`}
                      >
                        {event.type}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="grid gap-6">
        <div className="rounded-[2rem] border border-white/10 bg-white/8 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-300/80">
            Rincian tanggal
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {formatDisplayDate(selectedDate)}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Klik tanggal pada kalender untuk melihat daftar kejadian yang tercatat pada hari itu.
          </p>

          <div className="mt-5 space-y-3">
            {selectedEvents.length > 0 ? (
              selectedEvents.map((event) => (
                <article
                  key={event.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/50 p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${eventTone[event.type]}`}>
                      {event.type}
                    </span>
                    <h4 className="text-base font-semibold text-white">{event.name}</h4>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{event.note}</p>
                </article>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-6 text-sm leading-6 text-slate-300">
                Belum ada data pada tanggal ini. Admin dapat menambahkan kejadian baru melalui Google Form.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/8 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-amber-300/80">
                Ringkasan Bulan Ini
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">Data yang terbaca pada bulan aktif</h3>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
              {monthEvents.length} entri
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {monthEvents.length > 0 ? (
              monthEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/45 p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{event.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                      {event.type}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                    {event.date}
                  </span>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                Belum ada data untuk bulan yang sedang dibuka.
              </p>
            )}
          </div>
        </div>
      </aside>
    </section>
  );
}
