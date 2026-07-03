export type CalendarEventType =
  | "Kelahiran"
  | "Kematian"
  | "Perpindahan Keluar"
  | "Warga Baru";

export interface VillageEvent {
  id: string;
  date: string;
  type: CalendarEventType;
  name: string;
  note: string;
}

export interface VillageProfile {
  name: string;
  tagline: string;
  description: string;
  profile: string;
  visionMission: string;
  logoUrl?: string;
}

export interface VillageHistory {
  title: string;
  story: string;
  development: string;
}

export interface DayCell {
  isoDate: string | null;
  inCurrentMonth: boolean;
  label: number | null;
}

export const googleFormUrl =
  process.env.NEXT_PUBLIC_GOOGLE_FORM_URL ??
  "https://forms.gle/isi-tautan-google-form-desa";

export const googleSpreadsheetUrl =
  process.env.NEXT_PUBLIC_GOOGLE_SPREADSHEET_URL ??
  "https://docs.google.com/spreadsheets/d/isi-tautan-spreadsheet-desa";

export const adminCredentials = {
  username: "admin",
  password: "desa123",
};

export const defaultVillageProfile: VillageProfile = {
  name: "Desa Sinar Lestari",
  tagline: "Kalender digital pendataan penduduk yang rapi, cepat, dan mudah diakses.",
  description:
    "Sistem ini mendigitalisasi pencatatan kependudukan yang sebelumnya ditempel pada kalender fisik, sehingga perangkat desa dapat memantau kejadian penting berdasarkan tanggal secara terstruktur.",
  profile:
    "Desa Sinar Lestari adalah desa yang mengutamakan pelayanan penduduk berbasis data. Website ini dipakai sebagai pusat informasi tanggalan kejadian kependudukan, bukan sekadar website profil biasa.",
  visionMission:
    "Visi: mewujudkan administrasi desa yang tertib, transparan, dan responsif.\n\nMisi: memudahkan pendataan kelahiran, kematian, perpindahan, dan warga baru; menyajikan data berdasarkan tanggal; serta memberi ruang pengelolaan profil dan sejarah desa tanpa mengubah kode program.",
};

export const defaultVillageHistory: VillageHistory = {
  title: "Sejarah Singkat Desa Sinar Lestari",
  story:
    "Desa Sinar Lestari tumbuh dari permukiman agraris yang berkembang di sekitar jalur perdagangan lokal. Seiring bertambahnya penduduk, kebutuhan administrasi menjadi lebih kompleks dan memerlukan sistem pendataan yang lebih tertib.",
  development:
    "Dalam beberapa dekade terakhir, desa berkembang melalui perbaikan jalan lingkungan, penguatan layanan kependudukan, dan pembaruan sarana informasi. Digitalisasi kalender penduduk menjadi langkah lanjutan untuk menjaga akurasi data dan memudahkan akses informasi bagi warga maupun perangkat desa.",
};

export const defaultVillageEvents: VillageEvent[] = [
  {
    id: "event-1",
    date: "2026-07-15",
    type: "Kematian",
    name: "Bapak Ahmad",
    note: "Almarhum tercatat pada pukul 07.20 WIB di Dusun Melati.",
  },
  {
    id: "event-2",
    date: "2026-07-15",
    type: "Warga Baru",
    name: "Keluarga Budi",
    note: "Pindah masuk dari kecamatan tetangga ke RT 04.",
  },
  {
    id: "event-3",
    date: "2026-07-18",
    type: "Kelahiran",
    name: "Bayi dari Ibu Siti",
    note: "Bayi laki-laki lahir sehat di fasilitas kesehatan setempat.",
  },
  {
    id: "event-4",
    date: "2026-07-20",
    type: "Perpindahan Keluar",
    name: "Pak Rudi",
    note: "Mutasi domisili menuju kota kabupaten untuk pekerjaan baru.",
  },
  {
    id: "event-5",
    date: "2026-07-24",
    type: "Warga Baru",
    name: "Keluarga Lestari",
    note: "Penduduk baru menempati rumah di wilayah RT 02.",
  },
  {
    id: "event-6",
    date: "2026-07-28",
    type: "Kelahiran",
    name: "Anak dari Ibu Wulan",
    note: "Data kelahiran diterima dari bidan desa dan diperbarui pada hari yang sama.",
  },
  {
    id: "event-7",
    date: "2026-08-02",
    type: "Perpindahan Keluar",
    name: "Ibu Nani",
    note: "Keluar desa mengikuti suami ke luar pulau.",
  },
];

export function formatIsoDate(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatDisplayDate(isoDate: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${isoDate}T00:00:00`));
}

export function formatMonthLabel(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function isSameDay(isoDate: string, date: Date) {
  return isoDate === formatIsoDate(date);
}

export function buildMonthGrid(baseDate: Date) {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startDay = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const previousMonthDays = new Date(year, month, 0).getDate();

  const cells: DayCell[] = [];

  for (let offset = startDay - 1; offset >= 0; offset -= 1) {
    const day = previousMonthDays - offset;
    const date = new Date(year, month - 1, day);
    cells.push({
      isoDate: formatIsoDate(date),
      inCurrentMonth: false,
      label: day,
    });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    cells.push({
      isoDate: formatIsoDate(date),
      inCurrentMonth: true,
      label: day,
    });
  }

  const nextMonthFill = 42 - cells.length;
  for (let day = 1; day <= nextMonthFill; day += 1) {
    const date = new Date(year, month + 1, day);
    cells.push({
      isoDate: formatIsoDate(date),
      inCurrentMonth: false,
      label: day,
    });
  }

  return cells;
}

export function groupEventsByDate(events: VillageEvent[]) {
  return events.reduce<Record<string, VillageEvent[]>>((accumulator, event) => {
    if (!accumulator[event.date]) {
      accumulator[event.date] = [];
    }

    accumulator[event.date].push(event);
    return accumulator;
  }, {});
}

export function sortEvents(events: VillageEvent[]) {
  return [...events].sort((left, right) => {
    if (left.date === right.date) {
      return left.name.localeCompare(right.name);
    }

    return left.date.localeCompare(right.date);
  });
}
