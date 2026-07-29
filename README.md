# Kalender Digital Desa

Sistem informasi pendataan penduduk desa berbasis kalender digital.

## Fitur Utama

- Kalender digital untuk kejadian penduduk berdasarkan tanggal.
- Halaman publik untuk Profil Desa dan Sejarah Desa.
- Login admin tanpa dashboard terpisah.
- Edit profil dan sejarah langsung dari website.
- Integrasi input data melalui Google Form dan pembacaan data dari Google Spreadsheet publik.

## Teknologi

Next.js 16 · React 19 · TypeScript 5 · Tailwind CSS 4 · Bun

## Menjalankan Aplikasi

```bash
bun install
bun dev
```

Buka <http://localhost:3000>.

## Perintah Tersedia

| Perintah | Keterangan |
|----------|------------|
| `bun dev` | Menjalankan dev server |
| `bun run build` | Build produksi |
| `bun run lint` | ESLint (flat config) |

## Variabel Environment

Salin `.env.example` menjadi `.env.local` lalu isi tautan yang sesuai.

- `NEXT_PUBLIC_GOOGLE_FORM_URL`: tautan Google Form untuk input data.
- `NEXT_PUBLIC_GOOGLE_SPREADSHEET_URL`: tautan Google Spreadsheet untuk akses data.
- `GOOGLE_SHEET_CSV_URL`: tautan CSV publik spreadsheet yang dibaca API `/api/events`.

Semua fitur publik tetap berjalan tanpa env (menggunakan data contoh bawaan).

## Format Spreadsheet

Spreadsheet publik sebaiknya memiliki kolom berikut:

- `date` atau `tanggal` dengan format `YYYY-MM-DD`
- `type` atau `jenis`
- `name` atau `nama`
- `note` atau `keterangan`

Contoh baris:

```text
2026-07-15,Kematian,Bapak Ahmad,Almarhum tercatat pukul 07.20 WIB
```

## Catatan Data Desa

- Perubahan Profil Desa dan Sejarah Desa disimpan di localStorage (hilang jika cache dibersihkan).
- Data kalender mencoba membaca dari Google Spreadsheet publik, lalu fallback ke data contoh.

## Build

```bash
bun run lint
bun run build
```
