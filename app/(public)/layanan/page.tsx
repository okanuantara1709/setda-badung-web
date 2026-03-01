import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Users, Building2, ShieldCheck, BarChart3, MessageSquare, ArrowRight, type LucideIcon } from "lucide-react";
import { db } from "@/lib/db";
import { layanan } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Layanan Publik",
  description: "Layanan publik yang disediakan Sekretariat Daerah Kabupaten Badung untuk masyarakat dan aparatur pemerintahan."
};

export const dynamic = "force-dynamic";

const lucideMap: Record<string, LucideIcon> = { FileText, Users, Building2, ShieldCheck, BarChart3, MessageSquare };

export default async function LayananPage() {
  const items = await db.select().from(layanan).where(eq(layanan.isActive, true)).orderBy(asc(layanan.urutan));

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan" },
        ]}
        title="Layanan Publik"
        subtitle="Layanan yang disediakan Sekretariat Daerah Kabupaten Badung"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!items.length ? (
          <div className="text-center py-20 text-muted-foreground">Belum ada data layanan.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => {
              const ikon = item.ikon ?? "";
              const isEmoji = ikon && !lucideMap[ikon];
              const Icon = lucideMap[ikon] ?? FileText;
              return (
                <Link
                  key={item.id}
                  href={`/layanan/${item.slug}`}
                  className="group bg-white rounded-xl p-6 border border-border hover:shadow-md hover:border-primary/20 transition-all"
                >
                  <div className="w-12 h-12 bg-primary-lighter rounded-xl flex items-center justify-center mb-4">
                    {isEmoji ? (
                      <span className="text-2xl leading-none">{ikon}</span>
                    ) : (
                      <Icon className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.judul}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.deskripsi}</p>
                  <span className="flex items-center gap-1 text-sm font-medium text-primary">
                    Lihat Detail
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-12 bg-white rounded-2xl p-8 border border-border text-center">
          <h2 className="text-xl font-bold text-foreground mb-3">Butuh Bantuan?</h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            Jika Anda membutuhkan informasi lebih lanjut atau memiliki pertanyaan seputar layanan kami, jangan ragu untuk menghubungi kami.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/layanan/pengaduan"
              className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
            >
              Sampaikan Pengaduan
            </Link>
            <Link
              href="/kontak"
              className="px-5 py-2.5 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-muted transition-colors"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
