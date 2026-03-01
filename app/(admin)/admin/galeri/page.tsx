import { db } from "@/lib/db";
import { galeri } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";
import GaleriListClient from "@/components/admin/galeri/GaleriListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kelola Galeri" };

export default async function AdminGaleriPage() {
  const items = await db.select().from(galeri).orderBy(desc(galeri.createdAt));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Galeri</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} foto</p>
        </div>
        <Link
          href="/admin/galeri/tambah"
          className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
        >
          + Upload Foto
        </Link>
      </div>
      <GaleriListClient items={items} />
    </div>
  );
}
