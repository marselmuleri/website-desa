# Kalender Digital Desa

Sistem informasi pendataan penduduk desa berbasis kalender digital.

## Fitur Utama

- Kalender digital untuk kejadian penduduk berdasarkan tanggal.
- Halaman publik untuk Profil Desa dan Sejarah Desa.
- Login admin tanpa dashboard terpisah.
- Edit profil dan sejarah langsung dari website.
- Integrasi input data melalui Google Form dan pembacaan data dari Google Spreadsheet publik.

## Menjalankan Aplikasi

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Variabel Environment

Salin [.env.example](.env.example) menjadi `.env.local` lalu isi tautan yang sesuai.

- `NEXT_PUBLIC_GOOGLE_FORM_URL`: tautan Google Form untuk input data.
- `NEXT_PUBLIC_GOOGLE_SPREADSHEET_URL`: tautan Google Spreadsheet untuk akses data.
- `GOOGLE_SHEET_CSV_URL`: tautan CSV publik spreadsheet yang dibaca API `/api/events`.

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

## Login Admin

- Akun demo: `admin` / `desa123`
- Login diproses lewat server dan disimpan sebagai cookie, sehingga tetap bekerja saat dibuka dari alamat IP jaringan lokal.
- Logout tersedia di navbar setelah admin masuk.

## Catatan Data Desa

- Perubahan Profil Desa dan Sejarah Desa disimpan di browser untuk demo ini.
- Data kalender mencoba membaca dari Google Spreadsheet publik, lalu fallback ke data contoh bila spreadsheet belum diisi.

## Build

```bash
npm run lint
npm run build
```
