import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Megaphone, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { db } from "@/lib/db";
import { pengumuman } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [item] = await db.select().from(pengumuman).where(eq(pengumuman.slug, slug)).limit(1);
  if (!item) return { title: "Pengumuman Tidak Ditemukan" };
  const desc = item.konten ? item.konten.replace(/<[^>]*>/g, "").slice(0, 160) : `Pengumuman: ${item.judul}`;
  return {
    title: item.judul,
    description: desc,
    openGraph: {
      title: item.judul,
      description: desc,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: item.judul,
      description: desc,
    },
  };
}

function formatTanggal(tanggal: string) {
  return new Date(tanggal).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTanggalShort(tanggal: string) {
  return new Date(tanggal).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function DetailPengumumanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [item] = await db
    .select()
    .from(pengumuman)
    .where(eq(pengumuman.slug, slug))
    .limit(1);

  if (!item || !item.isActive) notFound();

  const allItems = await db
    .select({ id: pengumuman.id, slug: pengumuman.slug, judul: pengumuman.judul, tanggal: pengumuman.tanggal })
    .from(pengumuman)
    .where(eq(pengumuman.isActive, true))
    .orderBy(desc(pengumuman.tanggal))
    .limit(10);

  const currentIdx = allItems.findIndex((p) => p.id === item.id);
  const prev = currentIdx < allItems.length - 1 ? allItems[currentIdx + 1] : null;
  const next = currentIdx > 0 ? allItems[currentIdx - 1] : null;

  const recent = allItems.filter((p) => p.id !== item.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Informasi" },
          { label: "Pengumuman", href: "/informasi/pengumuman" },
          { label: item.judul },
        ]}
        title={item.judul}
        icon={Megaphone}
        badge="Pengumuman Resmi"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-accent" />
            <span className="text-accent font-medium">Pengumuman Resmi</span>
          </div>
          <span>·</span>
          <span>{formatTanggal(item.tanggal)}</span>
        </div>

        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-muted/40 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Isi Pengumuman</span>
          </div>
          <div className="p-6 md:p-10">
            {item.konten ? (
              <div
                className="prose prose-sm max-w-none text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.konten }}
              />
            ) : (
              <p className="text-muted-foreground text-center py-8">Konten tidak tersedia.</p>
            )}
          </div>
        </div>

        {(prev || next) && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prev ? (
              <Link
                href={`/informasi/pengumuman/${prev.slug}`}
                className="group flex items-start gap-3 bg-white rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-md transition-all"
              >
                <ChevronLeft className="w-5 h-5 text-muted-foreground/50 group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground mb-1">Pengumuman Sebelumnya</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {prev.judul}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{formatTanggalShort(prev.tanggal)}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/informasi/pengumuman/${next.slug}`}
                className="group flex items-start gap-3 bg-white rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-md transition-all sm:flex-row-reverse sm:text-right"
              >
                <ChevronRight className="w-5 h-5 text-muted-foreground/50 group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground mb-1">Pengumuman Berikutnya</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {next.judul}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{formatTanggalShort(next.tanggal)}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        )}

        <div className="mt-6">
          <Link
            href="/informasi/pengumuman"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Pengumuman
          </Link>
        </div>

        {recent.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-base font-bold text-foreground">Pengumuman Lainnya</h2>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="space-y-2">
              {recent.map((p) => (
                <Link
                  key={p.id}
                  href={`/informasi/pengumuman/${p.slug}`}
                  className="group flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-border hover:border-primary/20 hover:shadow-sm transition-all"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span className="flex-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {p.judul}
                  </span>
                  <span className="text-xs text-muted-foreground shrink-0">{formatTanggalShort(p.tanggal)}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
