import type { Metadata } from "next";
import { db } from "@/lib/db";
import { galeri } from "@/db/schema";
import { desc } from "drizzle-orm";
import { Images } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import GaleriClient from "@/components/galeri/GaleriClient";

export const metadata: Metadata = {
  title: "Galeri Foto",
  description: "Galeri dokumentasi foto kegiatan dan momen penting Sekretariat Daerah Kabupaten Badung."
};

export const dynamic = "force-dynamic";

export default async function GaleriPage() {
  const items = await db.select().from(galeri).orderBy(desc(galeri.tanggal));

  const kategoris = Array.from(new Set(items.map((i) => i.kategori).filter(Boolean)));

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Informasi" },
          { label: "Galeri" },
        ]}
        title="Galeri Foto"
        subtitle="Dokumentasi kegiatan Sekretariat Daerah Kabupaten Badung"
        icon={Images}
        badge="Dokumentasi"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {items.length > 0 && (
          <div className="flex items-center gap-6 mb-8 pb-6 border-b border-border">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{items.length}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Total Foto</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{kategoris.length}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Kategori</p>
            </div>
          </div>
        )}
        <GaleriClient items={items} />
      </div>
    </div>
  );
}
