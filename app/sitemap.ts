import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { posts, pengumuman, agenda, layanan } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://setda.badungkab.go.id";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [allPosts, allPengumuman, allAgenda, allLayanan] = await Promise.all([
    db
      .select({ slug: posts.slug, updatedAt: posts.updatedAt })
      .from(posts)
      .where(eq(posts.isPublished, true))
      .orderBy(desc(posts.publishedAt)),
    db
      .select({ slug: pengumuman.slug, updatedAt: pengumuman.updatedAt })
      .from(pengumuman)
      .where(eq(pengumuman.isActive, true))
      .orderBy(desc(pengumuman.tanggal)),
    db
      .select({ slug: agenda.slug, createdAt: agenda.createdAt })
      .from(agenda)
      .orderBy(desc(agenda.tanggal)),
    db
      .select({ slug: layanan.slug, createdAt: layanan.createdAt })
      .from(layanan)
      .where(eq(layanan.isActive, true)),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    { url: `${SITE_URL}/profil/tentang`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/profil/visi-misi`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/profil/struktur-organisasi`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/profil/penghargaan`, changeFrequency: "monthly", priority: 0.5 },

    { url: `${SITE_URL}/organisasi/asisten-1`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/organisasi/asisten-2`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/organisasi/asisten-3`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/organisasi/bag-tatapem`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-hukum`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-kesra`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-protokol`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-perekonomian`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-admpem`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-sda`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-pbj`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-organisasi`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-kerjasama`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-umum`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/organisasi/bag-renkeu`, changeFrequency: "monthly", priority: 0.5 },

    { url: `${SITE_URL}/informasi/berita`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/informasi/pengumuman`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/informasi/agenda`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/informasi/galeri`, changeFrequency: "weekly", priority: 0.6 },

    { url: `${SITE_URL}/layanan`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/layanan/pengaduan`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/layanan/faq`, changeFrequency: "monthly", priority: 0.6 },

    { url: `${SITE_URL}/transparansi`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/transparansi/anggaran`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/transparansi/kinerja`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/transparansi/perencanaan`, changeFrequency: "monthly", priority: 0.7 },

    { url: `${SITE_URL}/ppid`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/kontak`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/link-terkait`, changeFrequency: "monthly", priority: 0.4 },
  ];

  const beritaPages: MetadataRoute.Sitemap = allPosts.map((p) => ({
    url: `${SITE_URL}/informasi/berita/${p.slug}`,
    lastModified: p.updatedAt ?? undefined,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const pengumumanPages: MetadataRoute.Sitemap = allPengumuman.map((p) => ({
    url: `${SITE_URL}/informasi/pengumuman/${p.slug}`,
    lastModified: p.updatedAt ?? undefined,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const agendaPages: MetadataRoute.Sitemap = allAgenda.map((a) => ({
    url: `${SITE_URL}/informasi/agenda/${a.slug}`,
    lastModified: a.createdAt ?? undefined,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const layananPages: MetadataRoute.Sitemap = allLayanan.map((l) => ({
    url: `${SITE_URL}/layanan/${l.slug}`,
    lastModified: l.createdAt ?? undefined,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...beritaPages, ...pengumumanPages, ...agendaPages, ...layananPages];
}
