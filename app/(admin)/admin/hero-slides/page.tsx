import { db } from "@/lib/db";
import { heroSlides } from "@/db/schema";
import { asc } from "drizzle-orm";
import Link from "next/link";
import HeroSlideListClient from "@/components/admin/hero-slides/HeroSlideListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kelola Hero Slides" };

export default async function AdminHeroSlidesPage() {
  const items = await db.select().from(heroSlides).orderBy(asc(heroSlides.urutan));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Hero Slides</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} slide beranda</p>
        </div>
        <Link
          href="/admin/hero-slides/tambah"
          className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
        >
          + Tambah Slide
        </Link>
      </div>
      <HeroSlideListClient items={items} />
    </div>
  );
}
