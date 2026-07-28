export type CalendarEventType =
  | "Pernikahan"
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
  visionPoints: string[];
  missionPoints: string[];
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

export interface AdminDataSource {
  label: string;
  description: string;
  eventType: CalendarEventType;
  nameColumns: string[][];
  noteColumns?: string[];
  formUrl: string;
  spreadsheetUrl: string;
}

export const adminDataSources: AdminDataSource[] = [
  {
    label: "Data Pernikahan",
    description: "Form untuk input pernikahan warga beserta arsip spreadsheet pendukung.",
    eventType: "Pernikahan",
    nameColumns: [["nama pasangan", "pasangan"], ["nama suami", "suami"], ["nama istri", "istri"]],
    noteColumns: ["keterangan", "catatan", "detail", "notes"],
    formUrl: "https://forms.gle/LmRzqoxLJnbo9pbo7",
    spreadsheetUrl:
      "https://docs.google.com/spreadsheets/d/1OnbwAvY82Hr_XNWTuokj9zkMY7mxIhS6Zl9ui2kT-Mo/edit?usp=sharing",
  },
  {
    label: "Data Kepindahan Penduduk",
    description: "Form untuk mencatat penduduk yang pindah keluar atau mutasi domisili.",
    eventType: "Perpindahan Keluar",
    nameColumns: [["nama", "nama warga", "penduduk"]],
    noteColumns: ["keterangan", "catatan", "detail", "notes"],
    formUrl: "https://forms.gle/MXGH9q8qmkg23mg67",
    spreadsheetUrl:
      "https://docs.google.com/spreadsheets/d/1fMtumt6joUovzJgQb7d048pJgAy1iE0E_ZzpAxag89o/edit?usp=sharing",
  },
  {
    label: "Data Kematian",
    description: "Form untuk pendataan kematian agar pencatatan desa tetap rapi.",
    eventType: "Kematian",
    nameColumns: [["nama", "nama almarhum", "almarhum", "nama warga"]],
    noteColumns: ["keterangan", "catatan", "detail", "notes"],
    formUrl: "https://forms.gle/EDuj9ucJay8kT9S96",
    spreadsheetUrl:
      "https://docs.google.com/spreadsheets/d/1WiMRFtPXbCubldGAsZGWNrhurymmFkArrCOI2lXbAI8/edit?usp=sharing",
  },
  {
    label: "Data Kelahiran",
    description: "Form untuk pendataan kelahiran bayi baru di desa.",
    eventType: "Kelahiran",
    nameColumns: [["nama bayi"]],
    noteColumns: ["keterangan", "catatan", "detail", "notes"],
    formUrl: "https://forms.gle/Z2FvTLze6ypyuNKv5",
    spreadsheetUrl:
      "https://docs.google.com/spreadsheets/d/1pSHjgfuf3riLh4NEH9KX3cH29aApe0QlTqfScVKmKco/edit?usp=sharing",
  },
];

export const googleFormUrl =
  process.env.NEXT_PUBLIC_GOOGLE_FORM_URL ?? adminDataSources[0].formUrl;

export const googleSpreadsheetUrl =
  process.env.NEXT_PUBLIC_GOOGLE_SPREADSHEET_URL ?? adminDataSources[0].spreadsheetUrl;

export const adminCredentials = {
  username: process.env.ADMIN_USERNAME,
  password: process.env.ADMIN_PASSWORD,
};

export const defaultVillageProfile: VillageProfile = {
  name: "Desa Sambilawang",
  tagline: "Kalender digital pendataan penduduk yang rapi, cepat, dan mudah diakses.",
  description:
    "Website Desa Sambilawang merupakan media informasi dan layanan digital yang dikelola oleh Pemerintah Desa Sambilawang, Kecamatan Trangkil, Kabupaten Pati, Provinsi Jawa Tengah.",
  profile:
    "Desa Sambilawang adalah desa yang mengutamakan pelayanan penduduk berbasis data. Website ini dipakai sebagai pusat informasi tanggalan kejadian kependudukan, bukan sekadar website profil biasa.",
  visionMission:
    "Perubahan dan pembaruan merupakan komitmen Pemerintah Desa Sambilawang untuk terus meningkatkan kualitas penyelenggaraan pemerintahan dan pelayanan kepada masyarakat.\n\nVisi ini diwujudkan melalui transformasi dari kondisi yang baik menjadi lebih baik, dari sikap pesimis menuju sikap optimis, serta dari budaya kerja individu menjadi kerja tim yang solid, profesional, dan berwawasan.",
  visionPoints: [
    "Membangun organisasi pemerintahan desa yang tangguh, profesional, dan berintegritas.",
    "Menyelenggarakan tata kelola pemerintahan yang transparan, objektif, normatif, serta menjunjung tinggi nilai gotong royong, asah, asih, dan asuh.",
    "Mewujudkan pelayanan yang agamis, religius, akuntabel, aman, cepat, optimis, unggul, dan berdaya guna.",
    "Mengoptimalkan pengelolaan potensi sumber daya alam dan sumber daya manusia sebagai modal pembangunan desa.",
    "Menghadapi berbagai peluang dan tantangan pembangunan secara adaptif melalui pemerintahan yang semakin baik demi terwujudnya kesejahteraan masyarakat Desa Sambilawang."
  ],
  missionPoints: [
    "Mengoptimalkan kinerja perangkat desa sesuai tugas dan fungsinya demi memberikan pelayanan yang prima kepada masyarakat.",
    "Memperkuat koordinasi dan sinergi dengan seluruh mitra kerja.",
    "Mengembangkan kualitas sumber daya manusia serta mengelola potensi sumber daya alam secara berkelanjutan.",
    "Meningkatkan kapasitas kelembagaan desa agar semakin profesional dan mandiri.",
    "Mendorong partisipasi aktif masyarakat dalam setiap proses pembangunan desa.",
    "Menyelenggarakan pembangunan yang jujur, transparan, akuntabel, dan dapat dipertanggungjawabkan."
  ]
};

export const defaultVillageHistory: VillageHistory = {
  title: "Sejarah Singkat Desa Sambilawang",
  story:
    "Desa Sambilawang merupakan salah satu desa di Kecamatan Trangkil, Kabupaten Pati, Provinsi Jawa Tengah. Sejarah asal-usul desa ini diwariskan melalui cerita rakyat yang berkembang secara turun-temurun di tengah masyarakat. Konon, pada suatu masa datang seorang tokoh bijaksana yang singgah di sebuah pedukuhan yang kemudian berkembang menjadi Desa Sambilawang. Saat bertamu ke rumah seorang warga, sang tokoh melihat pemilik rumah sedang \"nyambi nggawe lawang\" (membuat pintu sambil tetap menerima tamu). Meskipun sedang bekerja, tuan rumah tetap menyambut tamunya dengan ramah dan penuh hormat. Sikap tersebut mencerminkan etos kerja yang tinggi tanpa mengabaikan nilai kesopanan dan keramahan.\n\nDari peristiwa tersebut diyakini lahir nama Sambilawang, yang berasal dari ungkapan \"nyambi nggawe lawang\". Hingga kini, nama tersebut menjadi simbol karakter masyarakat Desa Sambilawang yang menjunjung tinggi kerja keras, keramahan, dan semangat gotong royong.",
  development:
    "Dalam beberapa dekade terakhir, desa berkembang melalui pengembangan usaha lokal, pemanfaatan kekayaannya desa, penguatan layanan kependudukan, dan pembaruan sarana informasi. Digitalisasi kalender penduduk menjadi langkah lanjutan untuk menjaga akurasi data dan memudahkan akses informasi bagi warga maupun perangkat desa.",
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
    id: "event-1b",
    date: "2026-07-16",
    type: "Pernikahan",
    name: "Andi & Siti",
    note: "Akta pernikahan dicatat pada kantor desa setempat.",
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
  // Grid calendar uses Monday as the first day of the week.
  const startDay = (firstDay.getDay() + 6) % 7;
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

const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_EVENTS_URL ?? "";

export async function fetchVillageEvents(): Promise<VillageEvent[]> {
  if (!APPS_SCRIPT_URL) return defaultVillageEvents;

  try {
    const response = await fetch(APPS_SCRIPT_URL, { next: { revalidate: 60 } });
    if (!response.ok) return defaultVillageEvents;

    const data = (await response.json()) as VillageEvent[];
    return data.length ? sortEvents(data) : defaultVillageEvents;
  } catch {
    return defaultVillageEvents;
  }
}
