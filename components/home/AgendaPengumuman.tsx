import Link from "next/link";
import { Calendar, Megaphone, ArrowRight, Clock, MapPin } from "lucide-react";
import { db } from "@/lib/db";
import { agenda, pengumuman } from "@/db/schema";
import { eq, asc, desc } from "drizzle-orm";

function formatTanggal(tanggal: string) {
  const d = new Date(tanggal);
  return {
    hari: d.getDate().toString(),
    bulan: d.toLocaleDateString("id-ID", { month: "short" }),
    full: d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
  };
}

export default async function AgendaPengumuman() {
  const [agendaItems, pengumumanItems] = await Promise.all([
    db.select().from(agenda).orderBy(asc(agenda.tanggal)).limit(3),
    db.select().from(pengumuman).where(eq(pengumuman.isActive, true)).orderBy(desc(pengumuman.tanggal)).limit(4),
  ]);

  return (
    <section className="py-20 bg-muted relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 80%, rgba(26,58,107,0.05) 0%, transparent 50%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-end justify-between mb-7">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Jadwal</span>
                </div>
                <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">Agenda Kegiatan</h2>
              </div>
              <Link
                href="/informasi/agenda"
                className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light transition-colors"
              >
                Semua
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {agendaItems.map((item) => {
                const tgl = formatTanggal(item.tanggal);
                return (
                  <Link
                    key={item.id}
                    href={`/informasi/agenda/${item.slug}`}
                    className="group flex gap-4 p-4 rounded-2xl border border-border bg-white hover:border-primary/25 hover:shadow-md transition-all duration-200"
                  >
                    <div className="shrink-0 w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-xl flex flex-col items-center justify-center text-white shadow-sm shadow-primary/20">
                      <span className="text-lg font-extrabold leading-none">{tgl.hari}</span>
                      <span className="text-[10px] font-semibold opacity-75 leading-none mt-0.5 uppercase">{tgl.bulan}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-1.5">
                        {item.judul}
                      </h3>
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {item.waktu && (
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3 text-accent" />
                            {item.waktu}
                          </span>
                        )}
                        {item.lokasi && (
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3 text-accent" />
                            {item.lokasi}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground/25 group-hover:text-primary shrink-0 mt-1 transition-all group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between mb-7">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Megaphone className="w-3.5 h-3.5 text-accent" />
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Info</span>
                </div>
                <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">Pengumuman</h2>
              </div>
              <Link
                href="/informasi/pengumuman"
                className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light transition-colors"
              >
                Semua
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-2.5">
              {pengumumanItems.map((item) => {
                const tgl = formatTanggal(item.tanggal);
                return (
                  <Link
                    key={item.id}
                    href={`/informasi/pengumuman/${item.slug}`}
                    className="group flex items-start gap-3 p-4 rounded-2xl border border-border bg-white hover:border-primary/25 hover:shadow-md transition-all duration-200"
                  >
                    <div className="shrink-0 w-8 h-8 bg-primary-lighter border border-primary/15 rounded-lg flex items-center justify-center mt-0.5">
                      <Megaphone className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-1">
                        {item.judul}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {tgl.full}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/25 group-hover:text-primary shrink-0 mt-1 transition-all group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
