import { NewsDetailPage } from "@/components/news-detail-page";

export default async function DetailBeritaDesaRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <NewsDetailPage slug={slug} />;
}
