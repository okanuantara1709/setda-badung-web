import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, Clock, TrendingUp } from "lucide-react";
import { db } from "@/lib/db";
import { posts } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

function formatTanggal(date: Date | string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTanggalShort(date: Date | string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function BeritaTerbaru() {
  const berita = await db
    .select()
    .from(posts)
    .where(eq(posts.isPublished, true))
    .orderBy(desc(posts.publishedAt))
    .limit(4);

  if (!berita.length) return null;

  const [featured, ...rest] = berita;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px w-6 bg-accent/60" />
              <span className="text-accent text-xs font-bold uppercase tracking-widest">Terkini</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">Berita Terbaru</h2>
          </div>
          <Link
            href="/informasi/berita"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-primary/25 text-primary text-sm font-semibold hover:bg-primary hover:text-white transition-all duration-200"
          >
            Semua Berita
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {featured && (
            <Link
              href={`/informasi/berita/${featured.slug}`}
              className="group lg:col-span-3 relative rounded-2xl overflow-hidden bg-primary-dark min-h-[360px] flex flex-col justify-end shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {featured.gambar && (
                <Image
                  src={featured.gambar}
                  alt={featured.judul}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/30 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent text-white text-xs font-bold rounded-lg shadow-lg">
                  <TrendingUp className="w-3 h-3" />
                  Utama
                </span>
              </div>
              <div className="relative p-6">
                {featured.kategori && (
                  <span className="inline-block px-2.5 py-1 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold rounded-lg mb-3 border border-white/20">
                    {featured.kategori}
                  </span>
                )}
                <h3 className="text-xl font-bold text-white leading-snug mb-3 group-hover:text-accent transition-colors duration-200 line-clamp-3">
                  {featured.judul}
                </h3>
                <div className="flex items-center gap-2 text-white/55 text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatTanggal(featured.publishedAt)}
                </div>
              </div>
            </Link>
          )}

          <div className="lg:col-span-2 flex flex-col gap-3">
            {rest.map((item) => (
              <Link
                key={item.id}
                href={`/informasi/berita/${item.slug}`}
                className="group flex gap-4 p-4 rounded-xl border border-border hover:border-primary/25 hover:bg-primary-lighter/50 hover:shadow-sm transition-all duration-200"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-muted shrink-0">
                  {item.gambar && (
                    <Image
                      src={item.gambar}
                      alt={item.judul}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="80px"
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  {item.kategori && (
                    <span className="text-[10px] font-bold text-accent uppercase tracking-wide">
                      {item.kategori}
                    </span>
                  )}
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug mt-0.5 mb-2">
                    {item.judul}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatTanggalShort(item.publishedAt)}
                  </div>
                </div>
              </Link>
            ))}

            <Link
              href="/informasi/berita"
              className="mt-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-dashed border-border hover:border-primary/30 text-muted-foreground hover:text-primary text-sm font-semibold transition-all duration-200"
            >
              Lihat Semua
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
