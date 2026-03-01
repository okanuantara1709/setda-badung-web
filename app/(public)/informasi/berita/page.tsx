import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { db } from "@/lib/db";
import { posts } from "@/db/schema";
import { eq, desc, and, ilike, count } from "drizzle-orm";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Berita Terbaru",
  description: "Informasi berita terkini dan terbaru dari Sekretariat Daerah Kabupaten Badung mengenai kegiatan pemerintahan dan pelayanan publik."
};

export const dynamic = "force-dynamic";

const PER_PAGE = 9;

function formatTanggal(date: Date | string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const KATEGORI_LIST = ["Semua", "Pemerintahan", "Pengadaan", "Kesra", "Hukum", "Pembangunan"];

function PaginationNumbers({ currentPage, totalPages, buildHref }: { currentPage: number; totalPages: number; buildHref: (p: number) => string }) {
  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }
  return (
    <>
      {pages.map((p, idx) =>
        p === "..." ? (
          <span key={`ellipsis-${idx}`} className="w-9 h-9 flex items-center justify-center text-muted-foreground text-sm">…</span>
        ) : (
          <Link
            key={p}
            href={buildHref(p)}
            className={`w-9 h-9 flex items-center justify-center rounded-lg border text-sm font-medium transition-colors ${
              p === currentPage
                ? "bg-primary text-white border-primary"
                : "bg-white border-border text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {p}
          </Link>
        )
      )}
    </>
  );
}

export default async function BeritaPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; page?: string }>;
}) {
  const { kategori, page } = await searchParams;
  const activeKategori = kategori && kategori !== "Semua" ? kategori : null;
  const currentPage = Math.max(1, parseInt(page ?? "1", 10));
  const offset = (currentPage - 1) * PER_PAGE;

  const whereClause = activeKategori
    ? and(eq(posts.isPublished, true), ilike(posts.kategori, activeKategori))
    : eq(posts.isPublished, true);

  const [totalResult, berita] = await Promise.all([
    db.select({ count: count() }).from(posts).where(whereClause),
    db
      .select()
      .from(posts)
      .where(whereClause)
      .orderBy(desc(posts.publishedAt))
      .limit(PER_PAGE)
      .offset(offset),
  ]);

  const total = totalResult[0]?.count ?? 0;
  const totalPages = Math.ceil(total / PER_PAGE);

  const buildHref = (p: number, k?: string | null) => {
    const params = new URLSearchParams();
    const cat = k !== undefined ? k : activeKategori;
    if (cat) params.set("kategori", cat);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return `/informasi/berita${qs ? `?${qs}` : ""}`;
  };

  const featuredItem = currentPage === 1 && !activeKategori ? berita[0] : null;
  const gridItems = featuredItem ? berita.slice(1) : berita;

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Informasi" },
          { label: "Berita" },
        ]}
        title="Berita Terbaru"
        subtitle="Informasi terkini dari Sekretariat Daerah Kabupaten Badung"
        icon={Newspaper}
        badge="Informasi"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {KATEGORI_LIST.map((kat) => {
            const isActive = kat === "Semua" ? !activeKategori : activeKategori === kat;
            return (
              <Link
                key={kat}
                href={buildHref(1, kat === "Semua" ? null : kat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  isActive
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {kat}
              </Link>
            );
          })}
        </div>

        {!berita.length ? (
          <div className="text-center py-20 text-muted-foreground">Belum ada berita.</div>
        ) : (
          <>
            {featuredItem && (
              <Link
                href={`/informasi/berita/${featuredItem.slug}`}
                className="group relative block rounded-2xl overflow-hidden border border-border bg-white hover:shadow-xl transition-shadow mb-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative h-64 md:h-full min-h-[280px] bg-muted">
                    {featuredItem.gambar ? (
                      <Image
                        src={featuredItem.gambar}
                        alt={featuredItem.judul}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary-lighter to-primary/10 flex items-center justify-center">
                        <span className="text-primary/20 text-7xl font-bold">S</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 md:to-black/20" />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                      Berita Utama
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-7 md:p-10">
                    {featuredItem.kategori && (
                      <span className="inline-block mb-3 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full w-fit">
                        {featuredItem.kategori}
                      </span>
                    )}
                    <h2 className="text-xl md:text-2xl font-bold text-foreground leading-snug group-hover:text-primary transition-colors mb-3">
                      {featuredItem.judul}
                    </h2>
                    {featuredItem.ringkasan && (
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                        {featuredItem.ringkasan}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatTanggal(featuredItem.publishedAt)}
                      </div>
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
                        Baca Selengkapnya
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {gridItems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridItems.map((item) => (
                  <Link
                    key={item.id}
                    href={`/informasi/berita/${item.slug}`}
                    className="group bg-white rounded-xl overflow-hidden border border-border hover:shadow-md transition-shadow flex flex-col"
                  >
                    <div className="relative h-48 bg-muted shrink-0">
                      {item.gambar ? (
                        <Image
                          src={item.gambar}
                          alt={item.judul}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary-lighter flex items-center justify-center">
                          <span className="text-primary/30 text-4xl font-bold">S</span>
                        </div>
                      )}
                      {item.kategori && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-white text-xs font-medium rounded-full">
                          {item.kategori}
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatTanggal(item.publishedAt)}
                      </div>
                      <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors mb-2 flex-1">
                        {item.judul}
                      </h3>
                      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-3">
                        {item.ringkasan}
                      </p>
                      <span className="flex items-center gap-1 text-xs font-medium text-primary group-hover:gap-2 transition-all mt-auto">
                        Baca Selengkapnya
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <Link
                  href={buildHref(currentPage - 1)}
                  aria-disabled={currentPage <= 1}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    currentPage <= 1
                      ? "pointer-events-none opacity-40 bg-white border-border text-muted-foreground"
                      : "bg-white border-border text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Sebelumnya
                </Link>

                <div className="flex items-center gap-1">
                  <PaginationNumbers
                    currentPage={currentPage}
                    totalPages={totalPages}
                    buildHref={buildHref}
                  />
                </div>

                <Link
                  href={buildHref(currentPage + 1)}
                  aria-disabled={currentPage >= totalPages}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    currentPage >= totalPages
                      ? "pointer-events-none opacity-40 bg-white border-border text-muted-foreground"
                      : "bg-white border-border text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            <p className="text-center text-xs text-muted-foreground mt-4">
              Menampilkan {offset + 1}–{Math.min(offset + berita.length, total)} dari {total} berita
            </p>
          </>
        )}
      </div>
    </div>
  );
}
