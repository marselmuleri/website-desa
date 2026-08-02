import { del, list } from "@vercel/blob";
import { isNeonConfigured, replaceAllNews } from "../src/lib/news-db";

const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
const databaseUrl = process.env.DATABASE_URL;

if (!blobToken) {
  console.error(
    "BLOB_READ_WRITE_TOKEN belum diatur. Jalankan `vercel env pull` atau isi token dari dashboard Vercel.",
  );
  process.exit(1);
}

if (!databaseUrl || !isNeonConfigured) {
  console.error(
    "DATABASE_URL belum diatur. Salin .env.example, isi connection string Neon, lalu jalankan lagi.",
  );
  process.exit(1);
}

const { blobs } = await list({ prefix: "news-articles" });
const articleBlob = blobs.find((blob) => blob.pathname === "news-articles.json");

if (!articleBlob) {
  console.error(
    "news-articles.json tidak ditemukan di Blob. Tidak ada yang disinkronkan.",
  );
  process.exit(1);
}

console.log(`Membaca ${articleBlob.url} dari Blob...`);

const response = await fetch(articleBlob.url, { cache: "no-store" });
if (!response.ok) {
  console.error(
    `Gagal membaca Blob (HTTP ${response.status}). Sinkronisasi dibatalkan.`,
  );
  process.exit(1);
}

const articles = (await response.json()) as unknown[];

if (!Array.isArray(articles)) {
  console.error(
    "Isi news-articles.json bukan array. Sinkronisasi dibatalkan.",
  );
  process.exit(1);
}

console.log(`Menulis ${articles.length} artikel ke Neon...`);
await replaceAllNews(articles as Parameters<typeof replaceAllNews>[0]);

console.log("Artikel berhasil disinkronkan ke Neon.");
console.log("Menghapus salinan news-articles.json dari Blob...");
await del(articleBlob.url);

console.log(
  `Selesai. ${articles.length} artikel kini tersimpan di Neon dan Blob sudah dibersihkan.`,
);
