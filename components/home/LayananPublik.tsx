import Link from "next/link";
import {
  FileText,
  Users,
  Building2,
  ShieldCheck,
  BarChart3,
  MessageSquare,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { db } from "@/lib/db";
import { layanan } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

const lucideMap: Record<string, LucideIcon> = {
  FileText,
  Users,
  Building2,
  ShieldCheck,
  BarChart3,
  MessageSquare,
};

const cardStyles = [
  { icon: "bg-primary/10 text-primary", hover: "hover:border-primary/30 hover:bg-gradient-to-br hover:from-primary-lighter hover:to-white" },
  { icon: "bg-secondary/10 text-secondary", hover: "hover:border-secondary/30 hover:bg-gradient-to-br hover:from-secondary-lighter hover:to-white" },
  { icon: "bg-accent/15 text-accent-dark", hover: "hover:border-accent/30 hover:bg-gradient-to-br hover:from-accent-light hover:to-white" },
  { icon: "bg-emerald-100 text-emerald-700", hover: "hover:border-emerald-200 hover:bg-gradient-to-br hover:from-emerald-50 hover:to-white" },
  { icon: "bg-violet-100 text-violet-700", hover: "hover:border-violet-200 hover:bg-gradient-to-br hover:from-violet-50 hover:to-white" },
  { icon: "bg-rose-100 text-rose-700", hover: "hover:border-rose-200 hover:bg-gradient-to-br hover:from-rose-50 hover:to-white" },
];

export default async function LayananPublik() {
  const items = await db
    .select()
    .from(layanan)
    .where(eq(layanan.isActive, true))
    .orderBy(asc(layanan.urutan))
    .limit(6);

  if (!items.length) return null;

  return (
    <section className="py-20 bg-muted relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(30,107,79,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(212,162,62,0.06) 0%, transparent 50%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-primary text-xs font-semibold uppercase tracking-wider">Layanan Publik</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-3">
            Layanan Setda Badung
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Berbagai layanan yang disediakan Sekretariat Daerah Kabupaten Badung untuk memenuhi kebutuhan masyarakat dan stakeholder.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => {
            const ikon = item.ikon ?? "";
            const isEmoji = ikon && !lucideMap[ikon];
            const Icon = lucideMap[ikon] ?? FileText;
            const style = cardStyles[i % 6];
            return (
              <Link
                key={item.id}
                href={`/layanan/${item.slug}`}
                className={`group flex items-start gap-4 p-5 bg-white rounded-2xl border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${style.hover}`}
              >
                <div className={`p-3 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110 ${style.icon}`}>
                  {isEmoji ? (
                    <span className="text-xl leading-none">{ikon}</span>
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm mb-1 group-hover:text-primary transition-colors leading-snug">
                    {item.judul}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                    {item.deskripsi}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary shrink-0 mt-0.5 transition-all duration-200 group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/layanan"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-primary/30 text-primary text-sm font-semibold hover:bg-primary hover:text-white transition-all duration-200"
          >
            Lihat Semua Layanan
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
