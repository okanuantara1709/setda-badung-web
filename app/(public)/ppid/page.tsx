import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, ExternalLink, Shield, Mail, Phone, Clock, ChevronRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "PPID - Pejabat Pengelola Informasi dan Dokumentasi",
  description: "Portal PPID Sekretariat Daerah Kabupaten Badung untuk mengakses informasi publik dan layanan permohonan informasi."
};

const DOKUMEN_BERKALA = [
  { nama: "Laporan Keuangan Semester I 2025", ukuran: "2.4 MB", format: "PDF", href: "#" },
  { nama: "Laporan Keuangan Semester II 2024", ukuran: "2.1 MB", format: "PDF", href: "#" },
  { nama: "Laporan Kinerja Instansi Pemerintah (LKjIP) 2024", ukuran: "5.8 MB", format: "PDF", href: "#" },
  { nama: "Rencana Strategis Setda 2024–2029", ukuran: "3.2 MB", format: "PDF", href: "#" },
  { nama: "Rencana Kerja Tahunan 2025", ukuran: "1.8 MB", format: "PDF", href: "#" },
  { nama: "Perjanjian Kinerja 2025", ukuran: "0.9 MB", format: "PDF", href: "#" },
];

const DOKUMEN_SERTA_MERTA = [
  { nama: "Perda Badung No. 17 Tahun 2022 tentang Perubahan Perangkat Daerah", ukuran: "1.2 MB", format: "PDF", href: "#" },
  { nama: "Perbup Badung No. 33 Tahun 2021 tentang Kedudukan dan Tupoksi Setda", ukuran: "0.8 MB", format: "PDF", href: "#" },
  { nama: "Standar Pelayanan Minimal (SPM) Setda 2025", ukuran: "1.1 MB", format: "PDF", href: "#" },
];

const KATEGORI_TRANSPARANSI = [
  { slug: "anggaran", label: "Anggaran & Keuangan", deskripsi: "APBD, DPA, laporan realisasi, dan laporan keuangan", ikon: "💰" },
  { slug: "kinerja", label: "Kinerja", deskripsi: "LKjIP, perjanjian kinerja, dan laporan evaluasi", ikon: "📊" },
  { slug: "perencanaan", label: "Perencanaan", deskripsi: "RPJMD, Renstra, RKPD, dan rencana kerja tahunan", ikon: "📋" },
];

function DocTable({ docs }: { docs: typeof DOKUMEN_BERKALA }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-foreground">Nama Dokumen</th>
            <th className="text-center py-3 px-4 font-semibold text-foreground w-24">Format</th>
            <th className="text-center py-3 px-4 font-semibold text-foreground w-24">Ukuran</th>
            <th className="text-center py-3 px-4 font-semibold text-foreground w-28">Unduh</th>
          </tr>
        </thead>
        <tbody>
          {docs.map((doc, i) => (
            <tr key={i} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-foreground">{doc.nama}</span>
                </div>
              </td>
              <td className="py-3 px-4 text-center">
                <span className="px-2 py-0.5 bg-primary-lighter text-primary text-xs font-medium rounded">{doc.format}</span>
              </td>
              <td className="py-3 px-4 text-center text-muted-foreground">{doc.ukuran}</td>
              <td className="py-3 px-4 text-center">
                <a
                  href={doc.href}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-white text-xs font-medium rounded-lg hover:bg-primary-light transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PPIDPage() {
  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "PPID" },
        ]}
        title="PPID"
        subtitle="Pejabat Pengelola Informasi dan Dokumentasi — Sekretariat Daerah Kabupaten Badung"
        icon={Shield}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 md:p-8 border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4">Tentang PPID</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Pejabat Pengelola Informasi dan Dokumentasi (PPID) Sekretariat Daerah Kabupaten Badung adalah pejabat yang bertanggung jawab di bidang penyimpanan, pendokumentasian, penyediaan, dan/atau pelayanan informasi di Sekretariat Daerah Kabupaten Badung.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              PPID Setda Badung berkomitmen untuk memberikan pelayanan informasi publik yang cepat, tepat, dan transparan sesuai dengan amanat Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik.
            </p>
            <div className="mt-6 p-4 bg-muted rounded-xl">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Dasar Hukum</p>
              <ul className="space-y-1.5">
                {[
                  "UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
                  "PP No. 61 Tahun 2010 tentang Pelaksanaan UU KIP",
                  "Permendagri No. 3 Tahun 2017 tentang Pedoman Pengelolaan Pelayanan Informasi dan Dokumentasi",
                  "Perbup Badung tentang PPID",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="text-accent shrink-0 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-border">
              <h3 className="font-bold text-foreground mb-4">Kontak PPID</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground">ppid@badungkab.go.id</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Telepon</p>
                    <p className="text-sm font-medium text-foreground">0361 419888 ext. 123</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Jam Pelayanan</p>
                    <p className="text-sm font-medium text-foreground">Senin–Jumat, 08.00–16.00 WITA</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-3">Ajukan Permohonan Informasi</h3>
              <p className="text-white/80 text-sm mb-4 leading-relaxed">
                Masyarakat dapat mengajukan permohonan informasi publik melalui formulir online atau datang langsung ke kantor PPID.
              </p>
              <a
                href="mailto:ppid@badungkab.go.id"
                className="flex items-center gap-2 bg-white text-primary px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/90 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Kirim Permohonan
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-bold text-foreground">Informasi Berkala</h2>
            <p className="text-sm text-muted-foreground mt-1">Informasi yang wajib disediakan dan diumumkan secara berkala</p>
          </div>
          <DocTable docs={DOKUMEN_BERKALA} />
        </div>

        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-bold text-foreground">Informasi Serta Merta</h2>
            <p className="text-sm text-muted-foreground mt-1">Informasi yang wajib diumumkan tanpa penundaan</p>
          </div>
          <DocTable docs={DOKUMEN_SERTA_MERTA} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-foreground mb-5">Transparansi Keuangan & Kinerja</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {KATEGORI_TRANSPARANSI.map((kat) => (
              <Link
                key={kat.slug}
                href={`/transparansi/${kat.slug}`}
                className="group bg-white rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-md transition-all"
              >
                <div className="text-3xl mb-3">{kat.ikon}</div>
                <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{kat.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{kat.deskripsi}</p>
                <span className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  Lihat Dokumen
                  <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
