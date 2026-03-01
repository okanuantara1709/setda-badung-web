import { db } from "@/lib/db";
import { galeri } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import GaleriForm from "@/components/admin/galeri/GaleriForm";

export const metadata = { title: "Edit Foto Galeri" };

export default async function EditGaleriPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [item] = await db.select().from(galeri).where(eq(galeri.id, Number(id)));
  if (!item) notFound();
  return (
    <GaleriForm
      initial={{
        id: item.id,
        judul: item.judul,
        gambar: item.gambar,
        kategori: item.kategori ?? "",
        tanggal: item.tanggal ?? "",
      }}
    />
  );
}
