import { db } from "@/lib/db";
import { pengumuman } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PengumumanForm from "@/components/admin/pengumuman/PengumumanForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Pengumuman" };

export default async function EditPengumumanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [item] = await db.select().from(pengumuman).where(eq(pengumuman.id, Number(id))).limit(1);
  if (!item) notFound();

  return (
    <PengumumanForm
      initial={{
        id: item.id,
        judul: item.judul,
        slug: item.slug,
        konten: item.konten ?? "",
        tanggal: item.tanggal,
        isActive: item.isActive ?? true,
      }}
    />
  );
}
