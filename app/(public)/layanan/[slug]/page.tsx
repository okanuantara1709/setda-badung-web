import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, Users, Building2, ShieldCheck, BarChart3, MessageSquare, type LucideIcon } from "lucide-react";
import { db } from "@/lib/db";
import { layanan } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [item] = await db.select().from(layanan).where(eq(layanan.slug, slug)).limit(1);
  if (!item) return { title: "Layanan Tidak Ditemukan" };
  const desc = item.deskripsi?.slice(0, 160) || `Layanan: ${item.judul}`;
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

const lucideMap: Record<string, LucideIcon> = { FileText, Users, Building2, ShieldCheck, BarChart3, MessageSquare };

export default async function DetailLayananPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [item] = await db.select().from(layanan).where(eq(layanan.slug, slug)).limit(1);

  if (!item || !item.isActive) notFound();

  const ikon = item.ikon ?? "";
  const isEmoji = ikon && !lucideMap[ikon];
  const Icon = lucideMap[ikon] ?? FileText;

  return (
    <div className="min-h-screen bg-muted">
      <div className="bg-primary text-white py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <Link href="/layanan" className="hover:text-white transition-colors">Layanan</Link>
            <span>/</span>
            <span>{item.judul}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              {isEmoji ? (
                <span className="text-2xl leading-none">{ikon}</span>
              ) : (
                <Icon className="w-6 h-6" />
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">{item.judul}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-border mb-6">
          {item.deskripsi && (
            <p className="text-muted-foreground leading-relaxed border-l-4 border-primary pl-4 mb-6">
              {item.deskripsi}
            </p>
          )}
          {item.konten ? (
            <div
              className="prose prose-sm max-w-none text-foreground leading-relaxed"
              dangerouslySetInnerHTML={{ __html: item.konten }}
            />
          ) : (
            <p className="text-muted-foreground text-center py-6">Informasi detail sedang disiapkan.</p>
          )}
        </div>

        <Link
          href="/layanan"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Daftar Layanan
        </Link>
      </div>
    </div>
  );
}
