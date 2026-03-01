import { db } from "@/lib/db";
import { pengumuman } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";
import PengumumanListClient from "@/components/admin/pengumuman/PengumumanListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kelola Pengumuman" };

export default async function AdminPengumumanPage() {
  const items = await db.select().from(pengumuman).orderBy(desc(pengumuman.tanggal));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Pengumuman</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} total pengumuman</p>
        </div>
        <Link href="/admin/pengumuman/tambah" className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors">
          + Tambah Pengumuman
        </Link>
      </div>
      <PengumumanListClient items={items} />
    </div>
  );
}
