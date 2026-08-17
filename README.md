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
- `ADMIN_USERNAME` / `ADMIN_PASSWORD`: kredensial login admin.
- `DATABASE_URL`: koneksi PostgreSQL self-hosted untuk penyimpanan artikel (`news`).

Semua fitur publik tetap berjalan tanpa env (menggunakan data contoh bawaan), kecuali penyimpanan artikel yang membutuhkan `DATABASE_URL`.

## Database (Artikel)

Artikel berita disimpan di PostgreSQL self-hosted (driver `postgres`/postgres.js), bukan Vercel/Neon/Blob. Siapkan basis data lalu buat tabel:

```bash
# 1. Buat database & user di server Postgres
sudo -u postgres psql       # lalu: CREATE USER desa WITH PASSWORD '...'; CREATE DATABASE website_desa OWNER desa;

# 2. Isi DATABASE_URL di .env

# 3. Buat tabel + seed artikel bawaan
bun run db:setup
```

Struktur tabel tercantum di `db/schema.sql`.

## Menjalankan di VPS (self-hosted)

```bash
bun install
bun run build
bunx pm2 start ecosystem.config.js   # atau: NEXT_PUBLIC_SITE_URL=... bun start
```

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
