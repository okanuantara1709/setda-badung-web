import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, ChevronRight, BookOpen, TrendingUp, Calendar, Scale, Shield } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Transparansi Informasi Publik",
  description: "Akses informasi publik dan dokumen transparansi Sekretariat Daerah Kabupaten Badung sesuai ketentuan keterbukaan informasi publik."
};

const KATEGORI_UTAMA = [
  {
    slug: "anggaran",
    label: "Anggaran & Keuangan",
    deskripsi: "APBD, DPA, laporan realisasi anggaran, dan laporan keuangan",
    icon: TrendingUp,
    warna: "bg-blue-50 border-blue-100 text-blue-600",
    warnaIcon: "bg-blue-100",
  },
  {
    slug: "kinerja",
    label: "Kinerja",
    deskripsi: "LKjIP, perjanjian kinerja, pengukuran kinerja, dan evaluasi SAKIP",
    icon: BookOpen,
    warna: "bg-emerald-50 border-emerald-100 text-emerald-600",
    warnaIcon: "bg-emerald-100",
  },
  {
    slug: "perencanaan",
    label: "Perencanaan",
    deskripsi: "RPJMD, Renstra, RKPD, dan rencana kerja tahunan",
    icon: Calendar,
    warna: "bg-violet-50 border-violet-100 text-violet-600",
    warnaIcon: "bg-violet-100",
  },
];

const DOKUMEN_TERBARU = [
  { nama: "LKjIP Sekretariat Daerah Tahun 2025", kategori: "Kinerja", tahun: "2025", ukuran: "5.8 MB", format: "PDF", href: "#" },
  { nama: "Perda APBD Kabupaten Badung Tahun 2026", kategori: "Anggaran & Keuangan", tahun: "2026", ukuran: "3.2 MB", format: "PDF", href: "#" },
  { nama: "RKPD Kabupaten Badung Tahun 2026", kategori: "Perencanaan", tahun: "2026", ukuran: "8.3 MB", format: "PDF", href: "#" },
  { nama: "Perjanjian Kinerja Sekda Tahun 2026", kategori: "Kinerja", tahun: "2026", ukuran: "0.9 MB", format: "PDF", href: "#" },
  { nama: "DPA Sekretariat Daerah Tahun 2026", kategori: "Anggaran & Keuangan", tahun: "2026", ukuran: "4.1 MB", format: "PDF", href: "#" },
];

const STATISTIK = [
  { label: "Total Dokumen", nilai: "50+", sub: "dokumen tersedia" },
  { label: "Kategori", nilai: "3", sub: "bidang transparansi" },
  { label: "Diperbarui", nilai: "2026", sub: "tahun terbaru" },
];

export default async function TransparansiIndexPage() {
  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Transparansi & Dokumen Publik" },
        ]}
        title="Transparansi & Dokumen Publik"
        subtitle="Akses dokumen resmi Sekretariat Daerah Kabupaten Badung secara terbuka dan akuntabel"
        icon={Scale}
        badge="Keterbukaan Informasi"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          {STATISTIK.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-border text-center">
              <p className="text-3xl font-extrabold text-primary">{stat.nilai}</p>
              <p className="text-xs font-semibold text-foreground mt-1">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="text-xl font-bold text-foreground">Kategori Dokumen</h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {KATEGORI_UTAMA.map((kat) => {
              const Icon = kat.icon;
              return (
                <Link
                  key={kat.slug}
                  href={`/transparansi/${kat.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl ${kat.warnaIcon} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${kat.warna.split(" ").find(c => c.startsWith("text-"))}`} />
                  </div>
                  <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors text-base">
                    {kat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{kat.deskripsi}</p>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
                    Lihat Dokumen
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <div>
              <h2 className="text-lg font-bold text-foreground">Dokumen Terbaru</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Dokumen yang baru ditambahkan atau diperbarui</p>
            </div>
          </div>
          <div className="divide-y divide-border/60">
            {DOKUMEN_TERBARU.map((doc, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4 hover:bg-muted/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground line-clamp-1">{doc.nama}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">{doc.kategori}</span>
                    <span className="text-muted-foreground/40">·</span>
                    <span className="text-xs text-muted-foreground">{doc.tahun}</span>
                    <span className="text-muted-foreground/40">·</span>
                    <span className="text-xs text-muted-foreground">{doc.ukuran}</span>
                  </div>
                </div>
                <span className="shrink-0 px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded border border-primary/15">
                  {doc.format}
                </span>
                <a
                  href={doc.href}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white text-xs font-medium rounded-lg hover:bg-primary-light transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-6 text-white">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg mb-2">PPID Setda Badung</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Pejabat Pengelola Informasi dan Dokumentasi melayani permohonan informasi publik sesuai UU No. 14 Tahun 2008.
            </p>
            <Link
              href="/ppid"
              className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              Kunjungi Halaman PPID
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-border">
            <h3 className="font-bold text-foreground mb-4">Ajukan Permohonan Informasi</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Tidak menemukan dokumen yang Anda cari? Ajukan permohonan informasi publik secara resmi kepada PPID Setda Badung.
            </p>
            <div className="space-y-2.5 mb-5">
              {[
                { label: "Email", nilai: "ppid@badungkab.go.id" },
                { label: "Telepon", nilai: "0361 419888 ext. 123" },
                { label: "Jam Layanan", nilai: "Senin–Jumat, 08.00–16.00 WITA" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground w-24 shrink-0">{item.label}</span>
                  <span className="font-medium text-foreground">{item.nilai}</span>
                </div>
              ))}
            </div>
            <a
              href="mailto:ppid@badungkab.go.id"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-light transition-colors"
            >
              Kirim Permohonan
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
