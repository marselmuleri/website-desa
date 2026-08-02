// Membuat tabel news di Neon lalu mengisi artikel bawaan (idempoten).
import { neon } from "@neondatabase/serverless";
import { villageNews } from "../src/lib/village-news";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error(
    "DATABASE_URL belum diatur. Salin .env.example, isi connection string Neon, lalu jalankan lagi.",
  );
  process.exit(1);
}

const sql = neon(databaseUrl);

await sql`
  CREATE TABLE IF NOT EXISTS news (
    slug TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content JSONB NOT NULL DEFAULT '[]',
    date TEXT NOT NULL,
    category TEXT NOT NULL,
    author TEXT NOT NULL,
    image_url TEXT NOT NULL,
    image_alt TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;

for (let index = 0; index < villageNews.length; index += 1) {
  const article = villageNews[index];
  await sql`
    INSERT INTO news (slug, title, excerpt, content, date, category, author, image_url, image_alt, position)
    VALUES (
      ${article.slug},
      ${article.title},
      ${article.excerpt},
      ${JSON.stringify(article.content)}::jsonb,
      ${article.date},
      ${article.category},
      ${article.author},
      ${article.imageUrl},
      ${article.imageAlt},
      ${index}
    )
    ON CONFLICT (slug) DO NOTHING
  `;
}

console.log(`Tabel news siap. ${villageNews.length} artikel bawaan sudah tersedia.`);
