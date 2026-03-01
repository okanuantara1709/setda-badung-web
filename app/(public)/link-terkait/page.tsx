import type { Metadata } from "next";
import { ExternalLink, Link2, Globe, Building2, MapPin, Building } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Link Terkait",
  description: "Tautan website resmi instansi pemerintah dan lembaga terkait Kabupaten Badung dan Provinsi Bali."
};

type LinkItem = {
  nama: string;
  deskripsi: string;
  href: string;
  inisial: string;
  warna: string;
};

type Kategori = {
  judul: string;
  icon: typeof Globe;
  links: LinkItem[];
};

const KATEGORI: Kategori[] = [
  {
    judul: "Pemerintah Pusat",
    icon: Building2,
    links: [
      { nama: "Portal Indonesia", deskripsi: "Portal resmi pemerintah Republik Indonesia", href: "https://indonesia.go.id", inisial: "RI", warna: "bg-red-50 text-red-600 border-red-100" },
      { nama: "Sekretariat Negara", deskripsi: "Sekretariat Negara Republik Indonesia", href: "https://setneg.go.id", inisial: "SN", warna: "bg-blue-50 text-blue-600 border-blue-100" },
      { nama: "Kementerian Dalam Negeri", deskripsi: "Kemendagri Republik Indonesia", href: "https://kemendagri.go.id", inisial: "KD", warna: "bg-green-50 text-green-600 border-green-100" },
      { nama: "Kementerian Keuangan", deskripsi: "Portal resmi Kemenkeu RI", href: "https://kemenkeu.go.id", inisial: "KK", warna: "bg-emerald-50 text-emerald-600 border-emerald-100" },
      { nama: "Bappenas", deskripsi: "Kementerian PPN/Bappenas RI", href: "https://bappenas.go.id", inisial: "BP", warna: "bg-violet-50 text-violet-600 border-violet-100" },
      { nama: "Kemenpan-RB", deskripsi: "Kementerian Pendayagunaan Aparatur Negara", href: "https://menpan.go.id", inisial: "MR", warna: "bg-orange-50 text-orange-600 border-orange-100" },
    ],
  },
  {
    judul: "Pemerintah Provinsi Bali",
    icon: MapPin,
    links: [
      { nama: "Pemprov Bali", deskripsi: "Portal resmi Pemerintah Provinsi Bali", href: "https://baliprov.go.id", inisial: "PB", warna: "bg-yellow-50 text-yellow-600 border-yellow-100" },
      { nama: "DPRD Provinsi Bali", deskripsi: "Dewan Perwakilan Rakyat Daerah Provinsi Bali", href: "https://dprd.baliprov.go.id", inisial: "DR", warna: "bg-sky-50 text-sky-600 border-sky-100" },
      { nama: "Bappeda Provinsi Bali", deskripsi: "Badan Perencanaan Pembangunan Daerah Prov. Bali", href: "#", inisial: "BD", warna: "bg-teal-50 text-teal-600 border-teal-100" },
    ],
  },
  {
    judul: "Pemerintah Kabupaten/Kota di Bali",
    icon: Building,
    links: [
      { nama: "Kota Denpasar", deskripsi: "Portal resmi Pemerintah Kota Denpasar", href: "https://denpasarkota.go.id", inisial: "DP", warna: "bg-primary/10 text-primary border-primary/20" },
      { nama: "Kab. Gianyar", deskripsi: "Portal resmi Pemerintah Kabupaten Gianyar", href: "https://gianyarkab.go.id", inisial: "GI", warna: "bg-rose-50 text-rose-600 border-rose-100" },
      { nama: "Kab. Tabanan", deskripsi: "Portal resmi Pemerintah Kabupaten Tabanan", href: "https://tabanankab.go.id", inisial: "TB", warna: "bg-lime-50 text-lime-600 border-lime-100" },
      { nama: "Kab. Klungkung", deskripsi: "Portal resmi Pemerintah Kabupaten Klungkung", href: "https://klungkungkab.go.id", inisial: "KL", warna: "bg-amber-50 text-amber-600 border-amber-100" },
      { nama: "Kab. Karangasem", deskripsi: "Portal resmi Pemerintah Kabupaten Karangasem", href: "https://karangasemkab.go.id", inisial: "KA", warna: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100" },
      { nama: "Kab. Buleleng", deskripsi: "Portal resmi Pemerintah Kabupaten Buleleng", href: "https://bulelengkab.go.id", inisial: "BL", warna: "bg-indigo-50 text-indigo-600 border-indigo-100" },
      { nama: "Kab. Jembrana", deskripsi: "Portal resmi Pemerintah Kabupaten Jembrana", href: "https://jembranakab.go.id", inisial: "JB", warna: "bg-cyan-50 text-cyan-600 border-cyan-100" },
      { nama: "Kab. Bangli", deskripsi: "Portal resmi Pemerintah Kabupaten Bangli", href: "https://banglikab.go.id", inisial: "BG", warna: "bg-purple-50 text-purple-600 border-purple-100" },
    ],
  },
  {
    judul: "Instansi Vertikal & Lembaga",
    icon: Globe,
    links: [
      { nama: "BPS Kab. Badung", deskripsi: "Badan Pusat Statistik Kabupaten Badung", href: "https://badungkab.bps.go.id", inisial: "BS", warna: "bg-blue-50 text-blue-600 border-blue-100" },
      { nama: "KPU Kab. Badung", deskripsi: "Komisi Pemilihan Umum Kabupaten Badung", href: "#", inisial: "KP", warna: "bg-red-50 text-red-600 border-red-100" },
      { nama: "BPN Kab. Badung", deskripsi: "Badan Pertanahan Nasional Kabupaten Badung", href: "#", inisial: "BN", warna: "bg-orange-50 text-orange-600 border-orange-100" },
      { nama: "BPKP Perwakilan Bali", deskripsi: "Badan Pengawasan Keuangan dan Pembangunan", href: "https://bpkp.go.id", inisial: "BK", warna: "bg-teal-50 text-teal-600 border-teal-100" },
    ],
  },
  {
    judul: "Layanan Digital Pemerintah",
    icon: Link2,
    links: [
      { nama: "LAPOR!", deskripsi: "Layanan Aspirasi dan Pengaduan Online Rakyat", href: "https://lapor.go.id", inisial: "LP", warna: "bg-green-50 text-green-600 border-green-100" },
      { nama: "SATU DATA Indonesia", deskripsi: "Portal data terbuka pemerintah Indonesia", href: "https://data.go.id", inisial: "SD", warna: "bg-sky-50 text-sky-600 border-sky-100" },
      { nama: "SIPD", deskripsi: "Sistem Informasi Pemerintahan Daerah", href: "https://sipd.kemendagri.go.id", inisial: "SP", warna: "bg-violet-50 text-violet-600 border-violet-100" },
      { nama: "e-Procurement", deskripsi: "Sistem Pengadaan Secara Elektronik (SPSE)", href: "https://lpse.badungkab.go.id", inisial: "EP", warna: "bg-emerald-50 text-emerald-600 border-emerald-100" },
      { nama: "Open Data Badung", deskripsi: "Portal data terbuka Kabupaten Badung", href: "#", inisial: "OD", warna: "bg-amber-50 text-amber-600 border-amber-100" },
      { nama: "PPID Badung", deskripsi: "Pejabat Pengelola Informasi dan Dokumentasi", href: "/ppid", inisial: "PI", warna: "bg-rose-50 text-rose-600 border-rose-100" },
    ],
  },
];

export default function LinkTerkaitPage() {
  const totalLinks = KATEGORI.reduce((sum, k) => sum + k.links.length, 0);

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Link Terkait" },
        ]}
        title="Link Terkait"
        subtitle="Tautan resmi ke website pemerintah dan lembaga terkait"
        icon={Link2}
        badge="Portal Pemerintah"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-6 mb-8 pb-6 border-b border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{totalLinks}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Total Tautan</p>
          </div>
          <div className="w-px h-10 bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{KATEGORI.length}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Kategori</p>
          </div>
        </div>

        <div className="space-y-10">
          {KATEGORI.map((kat) => {
            const Icon = kat.icon;
            return (
              <div key={kat.judul}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="text-base font-bold text-foreground">{kat.judul}</h2>
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground">{kat.links.length} tautan</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {kat.links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    const Tag = isExternal ? "a" : "a";
                    return (
                      <Tag
                        key={link.nama}
                        href={link.href}
                        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4 bg-white rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-md transition-all"
                      >
                        <div className={`shrink-0 w-11 h-11 rounded-xl border flex items-center justify-center text-sm font-bold ${link.warna}`}>
                          {link.inisial}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                            {link.nama}
                          </p>
                          <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{link.deskripsi}</p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary shrink-0 transition-colors" />
                      </Tag>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-white rounded-2xl p-6 border border-border text-center">
          <p className="text-sm text-muted-foreground">
            Ada tautan yang ingin ditambahkan?{" "}
            <a href="/kontak" className="text-primary hover:underline font-medium">
              Hubungi kami
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
