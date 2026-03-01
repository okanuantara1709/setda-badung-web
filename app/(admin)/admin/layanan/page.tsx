import { db } from "@/lib/db";
import { layanan } from "@/db/schema";
import { asc } from "drizzle-orm";
import Link from "next/link";
import LayananListClient from "@/components/admin/layanan/LayananListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kelola Layanan" };

export default async function AdminLayananPage() {
  const items = await db.select().from(layanan).orderBy(asc(layanan.urutan));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Layanan</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} layanan</p>
        </div>
        <Link
          href="/admin/layanan/tambah"
          className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
        >
          + Tambah Layanan
        </Link>
      </div>
      <LayananListClient items={items} />
    </div>
  );
}
