export type ImageBlockSize = "auto" | "wide" | "tall";

export type TextAlign = "left" | "center" | "right" | "justify";

export type ContentBlock =
  | { type: "text"; text: string; align?: TextAlign }
  | { type: "image"; src: string; alt: string; size?: ImageBlockSize };

export interface VillageNewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: ContentBlock[];
  date: string;
  category: string;
  author: string;
  imageUrl: string;
  imageAlt: string;
}

export const villageNews: VillageNewsArticle[] = [
  {
    slug: "gotong-royong-bersihkan-lingkungan-desa",
    title: "Warga Sambilawang Gotong Royong Bersihkan Lingkungan Desa",
    excerpt:
      "Warga bersama perangkat desa membersihkan saluran air dan fasilitas umum untuk menciptakan lingkungan yang sehat dan nyaman.",
    date: "2026-07-24",
    category: "Kegiatan Warga",
    author: "Redaksi Desa Sambilawang",
    imageUrl: "/images/Sambilawang.jpeg",
    imageAlt: "Suasana Desa Sambilawang",
    content: [
      {
        type: "text",
        text: "Pemerintah Desa Sambilawang bersama warga melaksanakan kerja bakti di sejumlah titik lingkungan desa. Kegiatan ini difokuskan pada pembersihan saluran air, jalan lingkungan, dan area fasilitas umum.",
      },
      {
        type: "text",
        text: "Warga dari berbagai RT terlihat bekerja sama membawa peralatan kebersihan. Semangat gotong royong tersebut menjadi bagian dari upaya menjaga desa tetap bersih, sehat, dan nyaman untuk seluruh masyarakat.",
      },
      {
        type: "text",
        text: "Pemerintah desa mengajak warga untuk melanjutkan kebiasaan menjaga kebersihan dari lingkungan rumah masing-masing. Dengan keterlibatan bersama, lingkungan desa diharapkan semakin tertata dan terhindar dari genangan air saat musim hujan.",
      },
    ],
  },
  {
    slug: "posyandu-bulan-juli-layanan-kesehatan-balita",
    title: "Posyandu Juli Hadirkan Layanan Kesehatan untuk Balita dan Ibu",
    excerpt:
      "Kegiatan posyandu rutin memberikan layanan penimbangan balita, imunisasi, serta edukasi gizi bagi para orang tua.",
    date: "2026-07-18",
    category: "Kesehatan",
    author: "Redaksi Desa Sambilawang",
    imageUrl: "/images/Sambilawang.jpeg",
    imageAlt: "Pemandangan Desa Sambilawang",
    content: [
      {
        type: "text",
        text: "Kegiatan posyandu rutin bulan Juli di Desa Sambilawang berjalan dengan tertib. Para kader melayani penimbangan balita, pencatatan perkembangan tumbuh kembang, serta konsultasi kesehatan dasar.",
      },
      {
        type: "text",
        text: "Selain pelayanan untuk balita, kegiatan ini juga menjadi ruang berbagi informasi bagi ibu mengenai pemenuhan gizi keluarga dan pentingnya imunisasi sesuai jadwal.",
      },
      {
        type: "text",
        text: "Pemerintah desa mengapresiasi peran kader dan masyarakat yang terus mendukung layanan kesehatan di tingkat desa. Warga diimbau untuk hadir secara rutin pada jadwal posyandu berikutnya.",
      },
    ],
  },
  {
    slug: "musyawarah-desa-susun-prioritas-pembangunan",
    title: "Musyawarah Desa Menyusun Prioritas Pembangunan Bersama Warga",
    excerpt:
      "Aspirasi warga dihimpun dalam musyawarah desa sebagai dasar penyusunan program pembangunan yang tepat sasaran.",
    date: "2026-07-10",
    category: "Pemerintahan",
    author: "Redaksi Desa Sambilawang",
    imageUrl: "/images/Sambilawang.jpeg",
    imageAlt: "Pemandangan Desa Sambilawang",
    content: [
      {
        type: "text",
        text: "Pemerintah Desa Sambilawang menggelar musyawarah desa untuk menghimpun usulan dan masukan masyarakat. Pertemuan dihadiri oleh perangkat desa, tokoh masyarakat, serta perwakilan warga dari setiap wilayah.",
      },
      {
        type: "text",
        text: "Berbagai kebutuhan warga dibahas secara terbuka, mulai dari perbaikan sarana lingkungan hingga program pemberdayaan masyarakat. Seluruh usulan dicatat untuk dipertimbangkan sesuai skala prioritas dan kemampuan anggaran.",
      },
      {
        type: "text",
        text: "Melalui musyawarah ini, pemerintah desa berharap proses pembangunan dapat berjalan transparan dan benar-benar menjawab kebutuhan masyarakat.",
      },
    ],
  },
];

export function getVillageNewsBySlug(slug: string) {
  return villageNews.find((article) => article.slug === slug);
}

export function formatNewsDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}
