import { db } from "@/lib/db";
import { agenda } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";
import AgendaListClient from "@/components/admin/agenda/AgendaListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kelola Agenda" };

export default async function AdminAgendaPage() {
  const items = await db.select().from(agenda).orderBy(desc(agenda.tanggal));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Agenda Kegiatan</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} total kegiatan</p>
        </div>
        <Link href="/admin/agenda/tambah" className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors">
          + Tambah Agenda
        </Link>
      </div>
      <AgendaListClient items={items} />
    </div>
  );
}
