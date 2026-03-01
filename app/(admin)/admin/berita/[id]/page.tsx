import { db } from "@/lib/db";
import { posts } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import BeritaForm from "@/components/admin/berita/BeritaForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Berita" };

export default async function EditBeritaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [item] = await db.select().from(posts).where(eq(posts.id, Number(id))).limit(1);
  if (!item) notFound();

  return (
    <BeritaForm
      initial={{
        id: item.id,
        judul: item.judul,
        slug: item.slug,
        ringkasan: item.ringkasan ?? "",
        konten: item.konten ?? "",
        gambar: item.gambar ?? "",
        kategori: item.kategori ?? "",
        isPublished: item.isPublished ?? false,
      }}
    />
  );
}
