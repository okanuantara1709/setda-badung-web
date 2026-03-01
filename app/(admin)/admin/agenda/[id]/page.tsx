import { db } from "@/lib/db";
import { agenda } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import AgendaForm from "@/components/admin/agenda/AgendaForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Agenda" };

export default async function EditAgendaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [item] = await db.select().from(agenda).where(eq(agenda.id, Number(id))).limit(1);
  if (!item) notFound();

  return (
    <AgendaForm
      initial={{
        id: item.id,
        judul: item.judul,
        slug: item.slug,
        deskripsi: item.deskripsi ?? "",
        tanggal: item.tanggal,
        waktu: item.waktu ?? "",
        lokasi: item.lokasi ?? "",
      }}
    />
  );
}
