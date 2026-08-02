// Lapisan penyimpanan artikel berita di Neon (PostgreSQL).
// Env-guarded: tanpa DATABASE_URL (atau URL tidak valid) semua fungsi no-op,
// agar build/import tidak pernah crash karena nilai env yang buruk.
// Redeploy trigger: env Vercel DATABASE_URL sudah diverifikasi valid.
import { neon } from "@neondatabase/serverless";
import type {
  ContentBlock,
  VillageNewsArticle,
} from "./village-news";

let sql: ReturnType<typeof neon> | null = null;

try {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    sql = neon(databaseUrl);
  }
} catch (error) {
  console.error(
    "DATABASE_URL tidak valid; penyimpanan Neon dinonaktifkan:",
    error instanceof Error ? error.message : String(error),
  );
}

export const isNeonConfigured = sql !== null;

interface NewsRow {
  slug: string;
  title: string;
  excerpt: string;
  content: ContentBlock[] | string;
  date: string;
  category: string;
  author: string;
  image_url: string;
  image_alt: string;
}

function parseContent(content: ContentBlock[] | string): ContentBlock[] {
  if (Array.isArray(content)) {
    return content;
  }

  try {
    return JSON.parse(content) as ContentBlock[];
  } catch {
    return [];
  }
}

function mapRowToArticle(row: NewsRow): VillageNewsArticle {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: parseContent(row.content),
    date: row.date,
    category: row.category,
    author: row.author,
    imageUrl: row.image_url,
    imageAlt: row.image_alt,
  };
}

export async function getAllNews(): Promise<VillageNewsArticle[]> {
  if (!sql) {
    return [];
  }

  const rows = (await sql`
    SELECT slug, title, excerpt, content, date, category, author, image_url, image_alt
    FROM news
    ORDER BY position ASC
  `) as NewsRow[];

  return rows.map(mapRowToArticle);
}

export async function replaceAllNews(
  articles: VillageNewsArticle[],
): Promise<void> {
  if (!sql) {
    return;
  }

  await sql.transaction((tx) => [
    tx`DELETE FROM news`,
    ...articles.map(
      (article, index) => tx`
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
      `,
    ),
  ]);
}
