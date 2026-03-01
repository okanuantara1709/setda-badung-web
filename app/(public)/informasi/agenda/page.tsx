import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { db } from "@/lib/db";
import { agenda } from "@/db/schema";
import { asc, and, gte, lte, sql } from "drizzle-orm";

export const metadata: Metadata = {
  title: "Agenda",
  description: "Agenda kegiatan dan acara resmi Sekretariat Daerah Kabupaten Badung yang akan datang dan sedang berlangsung."
};

export const dynamic = "force-dynamic";

const BULAN_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

function formatTanggal(tanggal: string) {
  const d = new Date(tanggal);
  return {
    hari: d.getDate().toString(),
    bulan: d.toLocaleDateString("id-ID", { month: "short" }),
    full: d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}

export default async function AgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ bulan?: string; tahun?: string }>;
}) {
  const { bulan, tahun } = await searchParams;

  const now = new Date();
  const activeTahun = parseInt(tahun ?? String(now.getFullYear()), 10);
  const activeBulan = bulan ? parseInt(bulan, 10) : null;

  let whereClause;
  if (activeBulan !== null) {
    const firstDay = `${activeTahun}-${String(activeBulan).padStart(2, "0")}-01`;
    const lastDay = new Date(activeTahun, activeBulan, 0).getDate();
    const lastDayStr = `${activeTahun}-${String(activeBulan).padStart(2, "0")}-${lastDay}`;
    whereClause = and(gte(agenda.tanggal, firstDay), lte(agenda.tanggal, lastDayStr));
  } else {
    whereClause = gte(agenda.tanggal, `${activeTahun}-01-01`);
  }

  const items = await db
    .select()
    .from(agenda)
    .where(whereClause)
    .orderBy(asc(agenda.tanggal));

  const today = now.toISOString().slice(0, 10);
  const mendatang = items.filter((i) => i.tanggal >= today);
  const selesai = items.filter((i) => i.tanggal < today);

  const buildHref = (b: number | null, t?: number) => {
    const p = new URLSearchParams();
    if (b !== null) p.set("bulan", String(b));
    const yr = t ?? activeTahun;
    if (yr !== now.getFullYear()) p.set("tahun", String(yr));
    const qs = p.toString();
    return `/informasi/agenda${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="min-h-screen bg-muted">
      <div className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <span>Informasi</span>
            <span>/</span>
            <span>Agenda</span>
          </div>
          <h1 className="text-3xl font-bold">Agenda Kegiatan</h1>
          <p className="text-white/70 mt-2">Jadwal kegiatan Sekretariat Daerah Kabupaten Badung</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-border p-5 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground text-sm">Filter Bulan</h2>
            <div className="flex items-center gap-2">
              <Link
                href={buildHref(activeBulan, activeTahun - 1)}
                className="text-xs px-2.5 py-1 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors"
              >
                ← {activeTahun - 1}
              </Link>
              <span className="text-sm font-bold text-primary px-2">{activeTahun}</span>
              <Link
                href={buildHref(activeBulan, activeTahun + 1)}
                className="text-xs px-2.5 py-1 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors"
              >
                {activeTahun + 1} →
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={buildHref(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                activeBulan === null
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-muted-foreground border-border hover:border-primary hover:text-primary"
              }`}
            >
              Semua
            </Link>
            {BULAN_NAMES.map((nama, idx) => {
              const b = idx + 1;
              const isActive = activeBulan === b;
              return (
                <Link
                  key={b}
                  href={buildHref(b)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    isActive
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-muted-foreground border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {nama}
                </Link>
              );
            })}
          </div>
        </div>

        {!items.length ? (
          <div className="text-center py-20 text-muted-foreground">
            Tidak ada agenda untuk periode ini.
          </div>
        ) : (
          <div className="space-y-10">
            {mendatang.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Agenda Mendatang
                </h2>
                <div className="space-y-3">
                  {mendatang.map((item) => {
                    const tgl = formatTanggal(item.tanggal);
                    return (
                      <Link
                        key={item.id}
                        href={`/informasi/agenda/${item.slug}`}
                        className="group flex gap-4 bg-white rounded-xl p-5 border border-border hover:border-primary/20 hover:shadow-md transition-all"
                      >
                        <div className="shrink-0 w-14 h-14 bg-primary rounded-xl flex flex-col items-center justify-center text-white">
                          <span className="text-lg font-bold leading-none">{tgl.hari}</span>
                          <span className="text-xs opacity-80 leading-none mt-0.5">{tgl.bulan}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
                            {item.judul}
                          </h3>
                          <div className="flex flex-wrap gap-x-4 gap-y-1">
                            {item.waktu && (
                              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="w-3.5 h-3.5" />
                                {item.waktu}
                              </span>
                            )}
                            {item.lokasi && (
                              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="w-3.5 h-3.5" />
                                {item.lokasi}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary shrink-0 mt-1 transition-colors" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {selesai.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-muted-foreground mb-4">Agenda Selesai</h2>
                <div className="space-y-3">
                  {selesai.map((item) => {
                    const tgl = formatTanggal(item.tanggal);
                    return (
                      <div key={item.id} className="flex gap-4 bg-white/60 rounded-xl p-5 border border-border opacity-60">
                        <div className="shrink-0 w-14 h-14 bg-muted rounded-xl flex flex-col items-center justify-center text-muted-foreground">
                          <span className="text-lg font-bold leading-none">{tgl.hari}</span>
                          <span className="text-xs opacity-80 leading-none mt-0.5">{tgl.bulan}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-muted-foreground mb-1.5 leading-snug">{item.judul}</p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1">
                            {item.waktu && (
                              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="w-3.5 h-3.5" />
                                {item.waktu}
                              </span>
                            )}
                            {item.lokasi && (
                              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="w-3.5 h-3.5" />
                                {item.lokasi}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
