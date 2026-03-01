import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { db } from "@/lib/db";
import { pengumuman } from "@/db/schema";
import { eq, desc, count } from "drizzle-orm";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Pengumuman",
  description: "Informasi pengumuman resmi dan terbaru dari Sekretariat Daerah Kabupaten Badung untuk masyarakat dan aparatur."
};

export const dynamic = "force-dynamic";

const PER_PAGE = 10;

function formatTanggalBox(tanggal: string) {
  const d = new Date(tanggal);
  return {
    day: d.toLocaleDateString("id-ID", { day: "2-digit" }),
    month: d.toLocaleDateString("id-ID", { month: "short" }),
    year: d.toLocaleDateString("id-ID", { year: "numeric" }),
  };
}

function formatTanggal(tanggal: string) {
  return new Date(tanggal).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function PengumumanPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page ?? "1", 10));
  const offset = (currentPage - 1) * PER_PAGE;

  const [totalResult, items] = await Promise.all([
    db.select({ count: count() }).from(pengumuman).where(eq(pengumuman.isActive, true)),
    db
      .select()
      .from(pengumuman)
      .where(eq(pengumuman.isActive, true))
      .orderBy(desc(pengumuman.tanggal))
      .limit(PER_PAGE)
      .offset(offset),
  ]);

  const total = totalResult[0]?.count ?? 0;
  const totalPages = Math.ceil(total / PER_PAGE);

  const buildHref = (p: number) => {
    if (p <= 1) return "/informasi/pengumuman";
    return `/informasi/pengumuman?page=${p}`;
  };

  const latestItem = currentPage === 1 && items.length > 0 ? items[0] : null;
  const listItems = latestItem ? items.slice(1) : items;

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Informasi" },
          { label: "Pengumuman" },
        ]}
        title="Pengumuman"
        subtitle="Informasi resmi dari Sekretariat Daerah Kabupaten Badung"
        icon={Megaphone}
        badge="Informasi Resmi"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!items.length ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted-foreground/10 flex items-center justify-center">
              <Megaphone className="w-8 h-8 text-muted-foreground/40" />
            </div>
            <p className="text-muted-foreground">Belum ada pengumuman.</p>
          </div>
        ) : (
          <>
            {latestItem && (
              <Link
                href={`/informasi/pengumuman/${latestItem.slug}`}
                className="group flex gap-5 bg-white rounded-2xl p-6 border border-accent/30 hover:border-accent/60 hover:shadow-lg transition-all mb-6 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent to-accent-dark rounded-l-2xl" />
                <div className="shrink-0 flex flex-col items-center justify-center w-16 h-16 bg-accent/10 border border-accent/20 rounded-xl text-center ml-2">
                  <span className="text-2xl font-bold text-accent leading-none">{formatTanggalBox(latestItem.tanggal).day}</span>
                  <span className="text-xs font-medium text-accent/80 uppercase">{formatTanggalBox(latestItem.tanggal).month}</span>
                  <span className="text-xs text-accent/60">{formatTanggalBox(latestItem.tanggal).year}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block mb-2 px-2.5 py-0.5 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20">
                    Terbaru
                  </span>
                  <h3 className="font-bold text-foreground text-base group-hover:text-primary transition-colors leading-snug mb-1">
                    {latestItem.judul}
                  </h3>
                  <p className="text-xs text-muted-foreground">{formatTanggal(latestItem.tanggal)}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground/40 group-hover:text-primary shrink-0 mt-1 transition-colors" />
              </Link>
            )}

            {listItems.length > 0 && (
              <div className="space-y-3">
                {listItems.map((item) => {
                  const tanggal = formatTanggalBox(item.tanggal);
                  return (
                    <Link
                      key={item.id}
                      href={`/informasi/pengumuman/${item.slug}`}
                      className="group flex items-center gap-4 bg-white rounded-xl p-4 border border-border hover:border-primary/20 hover:shadow-md transition-all"
                    >
                      <div className="shrink-0 flex flex-col items-center justify-center w-12 h-12 bg-muted border border-border rounded-lg text-center">
                        <span className="text-base font-bold text-foreground leading-none">{tanggal.day}</span>
                        <span className="text-xs text-muted-foreground uppercase">{tanggal.month}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors leading-snug line-clamp-1">
                          {item.judul}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{tanggal.year}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary shrink-0 transition-colors" />
                    </Link>
                  );
                })}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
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
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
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
                  ))}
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
              Menampilkan {offset + 1}–{Math.min(offset + items.length, total)} dari {total} pengumuman
            </p>
          </>
        )}
      </div>
    </div>
  );
}
