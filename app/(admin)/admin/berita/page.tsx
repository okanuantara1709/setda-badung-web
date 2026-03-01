import { db } from "@/lib/db";
import { posts } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";
import BeritaListClient from "@/components/admin/berita/BeritaListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kelola Berita" };

export default async function AdminBeritaPage() {
  const items = await db.select().from(posts).orderBy(desc(posts.createdAt));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Berita</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} total artikel</p>
        </div>
        <Link
          href="/admin/berita/tambah"
          className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
        >
          + Tambah Berita
        </Link>
      </div>
      <BeritaListClient items={items} />
    </div>
  );
}
