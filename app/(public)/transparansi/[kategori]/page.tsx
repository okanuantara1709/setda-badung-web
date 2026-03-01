import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, Download, TrendingUp, BookOpen, Calendar, ArrowLeft } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

type Dokumen = {
  nama: string;
  tahun: string;
  ukuran: string;
  format: string;
  href: string;
};

type KategoriConfig = {
  label: string;
  deskripsi: string;
  icon: typeof TrendingUp;
  seksi: { judul: string; dokumen: Dokumen[] }[];
};

const KATEGORI_CONFIG: Record<string, KategoriConfig> = {
  anggaran: {
    label: "Anggaran & Keuangan",
    deskripsi: "Dokumen APBD, DPA, realisasi anggaran, dan laporan keuangan Sekretariat Daerah Kabupaten Badung.",
    icon: TrendingUp,
    seksi: [
      {
        judul: "Anggaran Pendapatan dan Belanja Daerah (APBD)",
        dokumen: [
          { nama: "Perda APBD Kabupaten Badung Tahun 2026", tahun: "2026", ukuran: "3.2 MB", format: "PDF", href: "#" },
          { nama: "Perda APBD Kabupaten Badung Tahun 2025", tahun: "2025", ukuran: "3.0 MB", format: "PDF", href: "#" },
          { nama: "Perda APBD-P Kabupaten Badung Tahun 2024", tahun: "2024", ukuran: "2.8 MB", format: "PDF", href: "#" },
          { nama: "Perda APBD Kabupaten Badung Tahun 2024", tahun: "2024", ukuran: "2.9 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Dokumen Pelaksanaan Anggaran (DPA)",
        dokumen: [
          { nama: "DPA Sekretariat Daerah Tahun 2026", tahun: "2026", ukuran: "4.1 MB", format: "PDF", href: "#" },
          { nama: "DPA Sekretariat Daerah Tahun 2025", tahun: "2025", ukuran: "3.9 MB", format: "PDF", href: "#" },
          { nama: "DPPA Sekretariat Daerah Tahun 2024", tahun: "2024", ukuran: "1.2 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Laporan Realisasi Anggaran",
        dokumen: [
          { nama: "Laporan Realisasi APBD Semester I Tahun 2025", tahun: "2025", ukuran: "1.8 MB", format: "PDF", href: "#" },
          { nama: "Laporan Realisasi APBD Tahun 2024", tahun: "2024", ukuran: "2.2 MB", format: "PDF", href: "#" },
          { nama: "Laporan Realisasi APBD Tahun 2023", tahun: "2023", ukuran: "2.0 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Laporan Keuangan",
        dokumen: [
          { nama: "Laporan Keuangan Setda Semester I Tahun 2025", tahun: "2025", ukuran: "2.4 MB", format: "PDF", href: "#" },
          { nama: "Laporan Keuangan Setda Tahun 2024 (Audited)", tahun: "2024", ukuran: "5.6 MB", format: "PDF", href: "#" },
          { nama: "Laporan Keuangan Setda Tahun 2023 (Audited)", tahun: "2023", ukuran: "5.1 MB", format: "PDF", href: "#" },
        ],
      },
    ],
  },
  kinerja: {
    label: "Kinerja",
    deskripsi: "Laporan akuntabilitas kinerja, perjanjian kinerja, pengukuran kinerja, dan hasil evaluasi SAKIP.",
    icon: BookOpen,
    seksi: [
      {
        judul: "Laporan Kinerja Instansi Pemerintah (LKjIP)",
        dokumen: [
          { nama: "LKjIP Sekretariat Daerah Tahun 2025", tahun: "2025", ukuran: "5.8 MB", format: "PDF", href: "#" },
          { nama: "LKjIP Sekretariat Daerah Tahun 2024", tahun: "2024", ukuran: "5.4 MB", format: "PDF", href: "#" },
          { nama: "LKjIP Sekretariat Daerah Tahun 2023", tahun: "2023", ukuran: "4.9 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Perjanjian Kinerja",
        dokumen: [
          { nama: "Perjanjian Kinerja Sekda Tahun 2026", tahun: "2026", ukuran: "0.9 MB", format: "PDF", href: "#" },
          { nama: "Perjanjian Kinerja Sekda Tahun 2025", tahun: "2025", ukuran: "0.8 MB", format: "PDF", href: "#" },
          { nama: "Perjanjian Kinerja Sekda Tahun 2024", tahun: "2024", ukuran: "0.8 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Evaluasi SAKIP",
        dokumen: [
          { nama: "Hasil Evaluasi SAKIP Setda Tahun 2025 (Predikat A)", tahun: "2025", ukuran: "1.4 MB", format: "PDF", href: "#" },
          { nama: "Hasil Evaluasi SAKIP Setda Tahun 2024 (Predikat A)", tahun: "2024", ukuran: "1.2 MB", format: "PDF", href: "#" },
          { nama: "Pengukuran Kinerja Semester I Tahun 2025", tahun: "2025", ukuran: "0.7 MB", format: "PDF", href: "#" },
        ],
      },
    ],
  },
  perencanaan: {
    label: "Perencanaan",
    deskripsi: "Dokumen perencanaan pembangunan daerah meliputi RPJMD, Renstra, RKPD, dan rencana kerja tahunan.",
    icon: Calendar,
    seksi: [
      {
        judul: "Rencana Pembangunan Jangka Menengah Daerah (RPJMD)",
        dokumen: [
          { nama: "RPJMD Kabupaten Badung 2024–2029", tahun: "2024", ukuran: "12.4 MB", format: "PDF", href: "#" },
          { nama: "RPJMD Kabupaten Badung 2016–2021", tahun: "2016", ukuran: "10.1 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Rencana Strategis (Renstra)",
        dokumen: [
          { nama: "Renstra Sekretariat Daerah 2024–2029", tahun: "2024", ukuran: "3.2 MB", format: "PDF", href: "#" },
          { nama: "Renstra Sekretariat Daerah 2016–2021", tahun: "2016", ukuran: "2.8 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Rencana Kerja Pemerintah Daerah (RKPD)",
        dokumen: [
          { nama: "RKPD Kabupaten Badung Tahun 2026", tahun: "2026", ukuran: "8.3 MB", format: "PDF", href: "#" },
          { nama: "RKPD Kabupaten Badung Tahun 2025", tahun: "2025", ukuran: "7.9 MB", format: "PDF", href: "#" },
          { nama: "RKPD Kabupaten Badung Tahun 2024", tahun: "2024", ukuran: "7.5 MB", format: "PDF", href: "#" },
        ],
      },
      {
        judul: "Rencana Kerja Tahunan (RKT)",
        dokumen: [
          { nama: "RKT Sekretariat Daerah Tahun 2026", tahun: "2026", ukuran: "1.8 MB", format: "PDF", href: "#" },
          { nama: "RKT Sekretariat Daerah Tahun 2025", tahun: "2025", ukuran: "1.6 MB", format: "PDF", href: "#" },
          { nama: "RKT Sekretariat Daerah Tahun 2024", tahun: "2024", ukuran: "1.5 MB", format: "PDF", href: "#" },
        ],
      },
    ],
  },
};

const SEMUA_KATEGORI = [
  { slug: "anggaran", label: "Anggaran & Keuangan" },
  { slug: "kinerja", label: "Kinerja" },
  { slug: "perencanaan", label: "Perencanaan" },
];

export function generateStaticParams() {
  return SEMUA_KATEGORI.map((k) => ({ kategori: k.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kategori: string }>;
}): Promise<Metadata> {
  const { kategori } = await params;
  const config = KATEGORI_CONFIG[kategori];
  if (!config) return { title: "Dokumen Tidak Ditemukan" };
  return {
    title: `Transparansi ${config.label}`,
    description: config.deskripsi,
    openGraph: {
      title: `Transparansi ${config.label}`,
      description: config.deskripsi,
    },
  };
}

export default async function TransparansiPage({
  params,
}: {
  params: Promise<{ kategori: string }>;
}) {
  const { kategori } = await params;
  const config = KATEGORI_CONFIG[kategori];
  if (!config) notFound();

  const Icon = config.icon;
  const totalDokumen = config.seksi.reduce((sum, s) => sum + s.dokumen.length, 0);

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Transparansi", href: "/transparansi" },
          { label: config.label },
        ]}
        title={config.label}
        subtitle={config.deskripsi}
        icon={Icon}
        badge="Dokumen Publik"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2 flex-1">
            {SEMUA_KATEGORI.map((kat) => (
              <Link
                key={kat.slug}
                href={`/transparansi/${kat.slug}`}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  kat.slug === kategori
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {kat.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-white px-4 py-1.5 rounded-full border border-border shrink-0">
            <FileText className="w-3.5 h-3.5" />
            <span>{totalDokumen} dokumen</span>
          </div>
        </div>

        <div className="space-y-5">
          {config.seksi.map((seksi) => (
            <div key={seksi.judul} className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="px-6 py-4 border-b border-border bg-muted/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <h2 className="font-bold text-foreground">{seksi.judul}</h2>
                </div>
                <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full border border-border">
                  {seksi.dokumen.length} dokumen
                </span>
              </div>

              <div className="divide-y divide-border/50">
                {seksi.dokumen.map((doc, i) => (
                  <div key={i} className="flex items-center gap-4 px-6 py-4 hover:bg-muted/20 transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                        {doc.nama}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground">Tahun {doc.tahun}</span>
                        <span className="text-muted-foreground/40">·</span>
                        <span className="text-xs text-muted-foreground">{doc.ukuran}</span>
                      </div>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded border border-primary/15">
                      {doc.format}
                    </span>
                    <a
                      href={doc.href}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 bg-primary text-white text-xs font-semibold rounded-lg hover:bg-primary-light transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Unduh
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white rounded-2xl p-5 border border-border">
          <Link
            href="/transparansi"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Dokumen Publik
          </Link>
          <p className="text-xs text-muted-foreground">
            Butuh dokumen lain?{" "}
            <a href="mailto:ppid@badungkab.go.id" className="text-primary hover:underline font-medium">
              Hubungi PPID Setda Badung
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
