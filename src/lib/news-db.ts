// Lapisan penyimpanan artikel berita di PostgreSQL (self-hosted).
// Env-guarded: tanpa DATABASE_URL (atau URL tidak valid) semua fungsi no-op,
// agar build/import tidak pernah crash karena nilai env yang buruk.
import postgres from "postgres";
import type {
  ContentBlock,
  VillageNewsArticle,
} from "./village-news";

let sql: postgres.Sql | null = null;

try {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    sql = postgres(databaseUrl);
  }
} catch (error) {
  console.error(
    "DATABASE_URL tidak valid; penyimpanan Postgres dinonaktifkan:",
    error instanceof Error ? error.message : String(error),
  );
}

export const isPostgresConfigured = sql !== null;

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

  await sql.begin(async (tx) => {
    await tx`DELETE FROM news`;

    for (let index = 0; index < articles.length; index += 1) {
      const article = articles[index];
      await tx`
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
      `;
    }
  });
}
