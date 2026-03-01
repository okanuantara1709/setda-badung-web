import { db } from "@/lib/db";
import { pejabat } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PejabatForm from "@/components/admin/pejabat/PejabatForm";

export const metadata = { title: "Edit Pejabat" };

export default async function EditPejabatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [item] = await db.select().from(pejabat).where(eq(pejabat.id, Number(id)));
  if (!item) notFound();
  return (
    <PejabatForm
      initial={{
        id: item.id,
        nama: item.nama,
        jabatan: item.jabatan,
        foto: item.foto ?? "",
        urutan: item.urutan ?? 0,
        isActive: item.isActive ?? true,
      }}
    />
  );
}
