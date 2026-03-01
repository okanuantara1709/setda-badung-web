import { db } from "@/lib/db";
import { heroSlides } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import HeroSlideForm from "@/components/admin/hero-slides/HeroSlideForm";

export const metadata = { title: "Edit Hero Slide" };

export default async function EditHeroSlidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [item] = await db.select().from(heroSlides).where(eq(heroSlides.id, Number(id)));
  if (!item) notFound();
  return (
    <HeroSlideForm
      initial={{
        id: item.id,
        judul: item.judul,
        subtitle: item.subtitle ?? "",
        deskripsi: item.deskripsi ?? "",
        gambar: item.gambar ?? "",
        ctaLabel: item.ctaLabel ?? "",
        ctaHref: item.ctaHref ?? "",
        urutan: item.urutan ?? 0,
        isActive: item.isActive ?? true,
      }}
    />
  );
}
