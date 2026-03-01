import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowLeft, Tag, Clock, Newspaper } from "lucide-react";
import { db } from "@/lib/db";
import { posts } from "@/db/schema";
import { eq, desc, ne, and, ilike } from "drizzle-orm";
import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [item] = await db.select().from(posts).where(eq(posts.slug, slug)).limit(1);
  if (!item) return { title: "Berita Tidak Ditemukan" };
  return {
    title: item.judul,
    description: item.ringkasan || `Baca berita: ${item.judul}`,
    openGraph: {
      title: item.judul,
      description: item.ringkasan || `Baca berita: ${item.judul}`,
      type: "article",
      publishedTime: item.publishedAt?.toISOString(),
      ...(item.gambar ? { images: [{ url: item.gambar, alt: item.judul }] } : {}),
    },
    twitter: {
      card: item.gambar ? "summary_large_image" : "summary",
      title: item.judul,
      description: item.ringkasan || `Baca berita: ${item.judul}`,
      ...(item.gambar ? { images: [item.gambar] } : {}),
    },
  };
}

function formatTanggal(date: Date | string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function estimasiMembaca(konten: string | null): string {
  if (!konten) return "1 menit";
  const words = konten.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} menit`;
}

export default async function DetailBeritaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [item] = await db
    .select()
    .from(posts)
    .where(eq(posts.slug, slug))
    .limit(1);

  if (!item || !item.isPublished) notFound();

  const relatedQuery = item.kategori
    ? db
        .select()
        .from(posts)
        .where(and(eq(posts.isPublished, true), ne(posts.id, item.id), ilike(posts.kategori, item.kategori)))
        .orderBy(desc(posts.publishedAt))
        .limit(3)
    : db
        .select()
        .from(posts)
        .where(and(eq(posts.isPublished, true), ne(posts.id, item.id)))
        .orderBy(desc(posts.publishedAt))
        .limit(3);

  const related = await relatedQuery;

  const beritaLain =
    related.length >= 3
      ? related
      : await db
          .select()
          .from(posts)
          .where(and(eq(posts.isPublished, true), ne(posts.id, item.id)))
          .orderBy(desc(posts.publishedAt))
          .limit(3);

  const displayRelated = (related.length >= 3 ? related : beritaLain).slice(0, 3);

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Informasi" },
          { label: "Berita", href: "/informasi/berita" },
          { label: item.judul },
        ]}
        title={item.judul}
        icon={Newspaper}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {item.kategori && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
              <Tag className="w-3 h-3" />
              {item.kategori}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-muted-foreground text-xs">
            <Calendar className="w-3.5 h-3.5" />
            {formatTanggal(item.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground text-xs">
            <Clock className="w-3.5 h-3.5" />
            Estimasi baca: {estimasiMembaca(item.konten)}
          </span>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden border border-border">
          {item.gambar && (
            <div className="relative h-64 md:h-[420px]">
              <Image
                src={item.gambar}
                alt={item.judul}
                fill
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          )}
          <div className="p-6 md:p-10">
            {item.ringkasan && (
              <p className="text-muted-foreground text-base leading-relaxed border-l-4 border-accent pl-4 mb-8 italic">
                {item.ringkasan}
              </p>
            )}
            {item.konten && (
              <div
                className="prose prose-sm max-w-none text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.konten }}
              />
            )}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link
            href="/informasi/berita"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Berita
          </Link>
          {item.kategori && (
            <Link
              href={`/informasi/berita?kategori=${encodeURIComponent(item.kategori)}`}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              Lihat semua berita {item.kategori}
            </Link>
          )}
        </div>

        {displayRelated.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="text-lg font-bold text-foreground">Berita Terkait</h2>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {displayRelated.map((b) => (
                <Link
                  key={b.id}
                  href={`/informasi/berita/${b.slug}`}
                  className="group bg-white rounded-xl overflow-hidden border border-border hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative h-36 bg-muted shrink-0">
                    {b.gambar ? (
                      <Image
                        src={b.gambar}
                        alt={b.judul}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary-lighter flex items-center justify-center">
                        <span className="text-primary/30 text-2xl font-bold">S</span>
                      </div>
                    )}
                    {b.kategori && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-primary/90 text-white text-xs rounded-full">
                        {b.kategori}
                      </span>
                    )}
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    <p className="text-xs text-muted-foreground mb-1">{formatTanggal(b.publishedAt)}</p>
                    <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors flex-1">
                      {b.judul}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
