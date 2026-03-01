import { db } from "@/lib/db";
import { posts, pengumuman, agenda, galeri, pejabat, pengaduan } from "@/db/schema";
import { eq, desc, count } from "drizzle-orm";
import { Newspaper, Megaphone, CalendarDays, Images, Users, MessageSquareWarning } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard Admin" };

function formatTanggal(date: Date | string | null) {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default async function AdminDashboardPage() {
  const [
    [{ totalBerita }],
    [{ totalPublished }],
    [{ totalPengumuman }],
    [{ totalAgenda }],
    [{ totalGaleri }],
    [{ totalPejabat }],
    [{ totalPengaduan }],
    beritaTerbaru,
    pengaduanTerbaru,
  ] = await Promise.all([
    db.select({ totalBerita: count() }).from(posts),
    db.select({ totalPublished: count() }).from(posts).where(eq(posts.isPublished, true)),
    db.select({ totalPengumuman: count() }).from(pengumuman),
    db.select({ totalAgenda: count() }).from(agenda),
    db.select({ totalGaleri: count() }).from(galeri),
    db.select({ totalPejabat: count() }).from(pejabat).where(eq(pejabat.isActive, true)),
    db.select({ totalPengaduan: count() }).from(pengaduan).where(eq(pengaduan.status, "baru")),
    db.select({ id: posts.id, judul: posts.judul, publishedAt: posts.publishedAt, isPublished: posts.isPublished, kategori: posts.kategori })
      .from(posts).orderBy(desc(posts.createdAt)).limit(5),
    db.select({ id: pengaduan.id, nama: pengaduan.nama, subjek: pengaduan.subjek, createdAt: pengaduan.createdAt, status: pengaduan.status })
      .from(pengaduan).orderBy(desc(pengaduan.createdAt)).limit(5),
  ]);

  const stats = [
    { label: "Total Berita", value: totalBerita, sub: `${totalPublished} dipublikasi`, icon: Newspaper, href: "/admin/berita", color: "bg-blue-50 text-blue-600" },
    { label: "Pengumuman", value: totalPengumuman, sub: "aktif", icon: Megaphone, href: "/admin/pengumuman", color: "bg-amber-50 text-amber-600" },
    { label: "Agenda", value: totalAgenda, sub: "kegiatan", icon: CalendarDays, href: "/admin/agenda", color: "bg-green-50 text-green-600" },
    { label: "Foto Galeri", value: totalGaleri, sub: "foto", icon: Images, href: "/admin/galeri", color: "bg-purple-50 text-purple-600" },
    { label: "Pejabat Aktif", value: totalPejabat, sub: "pejabat", icon: Users, href: "/admin/pejabat", color: "bg-primary-lighter text-primary" },
    { label: "Pengaduan Baru", value: totalPengaduan, sub: "belum ditangani", icon: MessageSquareWarning, href: "/admin/pengaduan", color: "bg-red-50 text-red-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Selamat datang di panel administrasi Setda Badung</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="bg-white rounded-xl p-4 border border-border hover:shadow-sm hover:border-primary/20 transition-all"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${s.color}`}>
              <s.icon className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs font-medium text-foreground mt-0.5">{s.label}</p>
            <p className="text-xs text-muted-foreground">{s.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-bold text-foreground text-sm">Berita Terbaru</h2>
            <Link href="/admin/berita" className="text-xs text-primary hover:underline">Lihat semua</Link>
          </div>
          <div className="divide-y divide-border">
            {beritaTerbaru.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted-foreground">Belum ada berita.</p>
            ) : (
              beritaTerbaru.map((item) => (
                <div key={item.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.judul}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{formatTanggal(item.publishedAt)}</p>
                  </div>
                  <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${
                    item.isPublished ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"
                  }`}>
                    {item.isPublished ? "Publik" : "Draft"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-bold text-foreground text-sm">Pengaduan Masuk</h2>
            <Link href="/admin/pengaduan" className="text-xs text-primary hover:underline">Lihat semua</Link>
          </div>
          <div className="divide-y divide-border">
            {pengaduanTerbaru.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted-foreground">Belum ada pengaduan.</p>
            ) : (
              pengaduanTerbaru.map((item) => (
                <div key={item.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.subjek}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.nama} · {formatTanggal(item.createdAt)}</p>
                  </div>
                  <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${
                    item.status === "baru" ? "bg-red-100 text-red-600" :
                    item.status === "proses" ? "bg-amber-100 text-amber-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
