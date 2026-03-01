import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { agenda } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [item] = await db.select().from(agenda).where(eq(agenda.slug, slug)).limit(1);
  if (!item) return { title: "Agenda Tidak Ditemukan" };
  const desc = item.deskripsi?.slice(0, 160) || `Agenda: ${item.judul}`;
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

export default async function DetailAgendaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [item] = await db
    .select()
    .from(agenda)
    .where(eq(agenda.slug, slug))
    .limit(1);

  if (!item) notFound();

  return (
    <div className="min-h-screen bg-muted">
      <div className="bg-primary text-white py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <Link href="/informasi/agenda" className="hover:text-white transition-colors">Agenda</Link>
            <span>/</span>
            <span className="truncate max-w-xs">{item.judul}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-snug">{item.judul}</h1>
          <div className="flex flex-wrap gap-4 mt-4">
            <span className="flex items-center gap-1.5 text-white/70 text-sm">
              <Calendar className="w-4 h-4" />
              {formatTanggal(item.tanggal)}
            </span>
            {item.waktu && (
              <span className="flex items-center gap-1.5 text-white/70 text-sm">
                <Clock className="w-4 h-4" />
                {item.waktu}
              </span>
            )}
            {item.lokasi && (
              <span className="flex items-center gap-1.5 text-white/70 text-sm">
                <MapPin className="w-4 h-4" />
                {item.lokasi}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {item.deskripsi && (
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-border mb-6">
            <h2 className="font-bold text-foreground mb-4">Deskripsi Kegiatan</h2>
            <p className="text-muted-foreground leading-relaxed">{item.deskripsi}</p>
          </div>
        )}

        <Link
          href="/informasi/agenda"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Agenda
        </Link>
      </div>
    </div>
  );
}
