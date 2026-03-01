import { db } from "@/lib/db";
import { layanan } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import LayananForm from "@/components/admin/layanan/LayananForm";

export const metadata = { title: "Edit Layanan" };

export default async function EditLayananPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [item] = await db.select().from(layanan).where(eq(layanan.id, Number(id)));
  if (!item) notFound();
  return (
    <LayananForm
      initial={{
        id: item.id,
        judul: item.judul,
        slug: item.slug,
        deskripsi: item.deskripsi ?? "",
        konten: item.konten ?? "",
        ikon: item.ikon ?? "",
        urutan: item.urutan ?? 0,
        isActive: item.isActive ?? true,
      }}
    />
  );
}
