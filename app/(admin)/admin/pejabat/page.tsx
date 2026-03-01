import { db } from "@/lib/db";
import { pejabat } from "@/db/schema";
import { asc } from "drizzle-orm";
import Link from "next/link";
import PejabatListClient from "@/components/admin/pejabat/PejabatListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kelola Pejabat" };

export default async function AdminPejabatPage() {
  const items = await db.select().from(pejabat).orderBy(asc(pejabat.urutan));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Pejabat</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} data pejabat</p>
        </div>
        <Link
          href="/admin/pejabat/tambah"
          className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
        >
          + Tambah Pejabat
        </Link>
      </div>
      <PejabatListClient items={items} />
    </div>
  );
}
