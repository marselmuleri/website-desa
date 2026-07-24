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
import { useCallback, useMemo, useState } from "react";

const weekdayLabels = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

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
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const closeDetail = useCallback(() => setIsDetailOpen(false), []);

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
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => moveMonth(-1)}
              className="rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
            >
              Sebelumnya
            </button>
            <h3 className="text-lg font-semibold text-primary sm:text-xl font-serif">
              {formatMonthLabel(monthAnchor)}
            </h3>
            <button
              type="button"
              onClick={() => moveMonth(1)}
              className="rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
            >
              Berikutnya
            </button>
          </div>

          {isAdmin ? (
            <div className="flex items-center gap-2">
              <a
                href={googleFormUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
              >
                Input Data
              </a>
              <a
                href={googleSpreadsheetUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-border bg-white px-3 py-1.5 text-sm font-semibold text-on-surface transition hover:bg-surface"
              >
                Edit Data
              </a>
            </div>
          ) : null}
        </div>

        <div className="mt-4">
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase text-on-surface/50">
            {weekdayLabels.map((label) => (
              <div key={label} className="py-2">
                {label}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1">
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
                      setIsDetailOpen(true);
                    }
                  }}
                  className={`min-h-20 rounded-lg border p-2 text-left transition ${cell.inCurrentMonth
                      ? "border-border bg-white hover:border-primary"
                      : "border-border-light bg-surface/30 text-on-surface/40"
                    } ${isSelected ? "ring-2 ring-primary" : ""}`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span
                      className={`text-sm font-semibold ${isToday ? "text-primary" : "text-on-surface"
                        }`}
                    >
                      {cell.label}
                    </span>
                    {hasEvents ? (
                      <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-on-secondary">
                        {cellEvents.length}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {cellEvents.slice(0, 2).map((event) => (
                      <span
                        key={event.id}
                        className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-on-secondary"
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

      {/* <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6"> */}
      {/*   <div className="flex items-center justify-between gap-4"> */}
      {/*     <p className="text-sm font-semibold text-primary/70"> */}
      {/*       Ringkasan Bulan Ini */}
      {/*     </p> */}
      {/*     <span className="rounded border border-border bg-white px-2 py-0.5 text-xs font-medium text-on-surface/60"> */}
      {/*       {monthEvents.length} entri */}
      {/*     </span> */}
      {/*   </div> */}
      {/**/}
      {/*   {monthEvents.length > 0 ? ( */}
      {/*     <div className="mt-3 flex flex-wrap gap-2"> */}
      {/*       {monthEvents.map((event) => ( */}
      {/*         <div */}
      {/*           key={event.id} */}
      {/*           className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm" */}
      {/*         > */}
      {/*           <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-on-secondary"> */}
      {/*             {event.type} */}
      {/*           </span> */}
      {/*           <span className="font-medium text-on-surface">{event.name}</span> */}
      {/*           <span className="text-xs text-on-surface/50">{event.date}</span> */}
      {/*         </div> */}
      {/*       ))} */}
      {/*     </div> */}
      {/*   ) : ( */}
      {/*     <p className="mt-3 text-sm text-on-surface/60"> */}
      {/*       Belum ada data untuk bulan yang sedang dibuka. */}
      {/*     </p> */}
      {/*   )} */}
      {/* </div> */}

      {isDetailOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={closeDetail}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="mx-4 w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-2xl border border-border bg-surface p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold text-primary font-serif">
                {formatDisplayDate(selectedDate)}
              </h3>
              <button
                type="button"
                onClick={closeDetail}
                className="rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold text-on-secondary transition hover:bg-secondary-hover"
              >
                Tutup
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {selectedEvents.length > 0 ? (
                selectedEvents.map((event) => (
                  <article
                    key={event.id}
                    className="rounded-xl border border-border bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-secondary px-3 py-1 text-xs font-semibold text-on-secondary">
                        {event.type}
                      </span>
                      <h4 className="text-base font-semibold text-on-surface">{event.name}</h4>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-on-surface/60">{event.note}</p>
                  </article>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-border bg-surface-hover p-6 text-sm leading-6 text-on-surface/60">
                  Belum ada data pada tanggal ini. Admin dapat menambahkan kejadian baru melalui Google Form.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
