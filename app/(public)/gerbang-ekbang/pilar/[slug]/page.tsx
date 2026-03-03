import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight, TrendingUp, BarChart3, Leaf, ShieldCheck,
  ArrowRight, Target, CheckCircle2, Clock, FileText,
  Building2, Briefcase, Sprout, Scale,
} from "lucide-react";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";

interface Program {
  nama: string;
  status: "selesai" | "berjalan" | "rencana";
  progress: number;
  deskripsi: string;
}

interface PilarData {
  judul: string;
  subjudul: string;
  deskripsi: string;
  icon: LucideIcon;
  color: string;
  colorBg: string;
  colorText: string;
  visi: string;
  sasaran: string[];
  program: Program[];
  capaian: { label: string; value: string; keterangan: string }[];
}

const pilarData: Record<string, PilarData> = {
  "ekonomi-berdaya": {
    judul: "Ekonomi Berdaya",
    subjudul: "Pilar 1 — Penguatan Ekonomi Daerah",
    deskripsi: "Memperkuat fondasi ekonomi Kabupaten Badung melalui penguatan BUMD, fasilitasi investasi strategis, dan pengembangan ekonomi kreatif berbasis kearifan lokal Bali.",
    icon: TrendingUp,
    color: "bg-amber-500",
    colorBg: "bg-amber-50",
    colorText: "text-amber-600",
    visi: "Mewujudkan perekonomian Badung yang inklusif, berdaya saing, dan berkelanjutan melalui sinergi antara pemerintah, swasta, dan masyarakat.",
    sasaran: [
      "Pertumbuhan ekonomi di atas 6% per tahun",
      "Peningkatan nilai investasi 20% per tahun",
      "Pengembangan 500 UMKM baru berbasis ekonomi kreatif",
      "Penguatan 5 BUMD dengan revenue growth minimal 15%",
    ],
    program: [
      { nama: "Fasilitasi Investasi Strategis", status: "berjalan", progress: 72, deskripsi: "Penyederhanaan perizinan dan one-stop service untuk investor domestik dan asing." },
      { nama: "Pengembangan Ekonomi Kreatif", status: "berjalan", progress: 58, deskripsi: "Pembinaan pelaku ekonomi kreatif di bidang kerajinan, kuliner, dan digital." },
      { nama: "Penguatan BUMD", status: "berjalan", progress: 85, deskripsi: "Restrukturisasi dan peningkatan kapasitas badan usaha milik daerah." },
      { nama: "Program Kredit Usaha Rakyat", status: "selesai", progress: 100, deskripsi: "Penyaluran KUR untuk pelaku UMKM di seluruh kecamatan." },
      { nama: "Digital Marketplace Badung", status: "rencana", progress: 15, deskripsi: "Platform digital untuk produk UMKM Badung." },
    ],
    capaian: [
      { label: "Investasi Masuk", value: "Rp 8.9T", keterangan: "+23.6% dari 2023" },
      { label: "UMKM Terbina", value: "1,247", keterangan: "Target: 1,500" },
      { label: "Revenue BUMD", value: "Rp 2.1T", keterangan: "+18% dari 2023" },
      { label: "Lapangan Kerja Baru", value: "3,850", keterangan: "Sektor pariwisata & kreatif" },
    ],
  },
  "pembangunan-terukur": {
    judul: "Pembangunan Terukur",
    subjudul: "Pilar 2 — Monitoring & Evaluasi Pembangunan",
    deskripsi: "Memastikan setiap rupiah anggaran pembangunan terukur dampaknya melalui monitoring real-time, transparansi anggaran, dan evaluasi kinerja OPD yang akuntabel.",
    icon: BarChart3,
    color: "bg-orange-500",
    colorBg: "bg-orange-50",
    colorText: "text-orange-600",
    visi: "Pembangunan yang terencana, terukur, dan transparan dengan akuntabilitas tinggi pada setiap level perangkat daerah.",
    sasaran: [
      "Realisasi anggaran pembangunan di atas 90%",
      "Seluruh OPD memiliki dashboard kinerja real-time",
      "Penilaian SAKIP minimal A (Sangat Baik)",
      "Zero tolerance terhadap keterlambatan pelaporan",
    ],
    program: [
      { nama: "Dashboard Pembangunan Real-time", status: "berjalan", progress: 90, deskripsi: "Sistem monitoring realisasi fisik dan keuangan seluruh OPD secara real-time." },
      { nama: "Evaluasi Kinerja OPD", status: "berjalan", progress: 78, deskripsi: "Penilaian kinerja perangkat daerah berbasis indikator terukur." },
      { nama: "Open Budget Portal", status: "berjalan", progress: 65, deskripsi: "Portal transparansi anggaran yang dapat diakses publik." },
      { nama: "Capacity Building ASN", status: "selesai", progress: 100, deskripsi: "Pelatihan perencanaan dan pelaporan untuk ASN di seluruh OPD." },
      { nama: "AI-Powered Budget Analysis", status: "rencana", progress: 10, deskripsi: "Analisis anggaran berbasis kecerdasan buatan untuk optimalisasi alokasi." },
    ],
    capaian: [
      { label: "Realisasi Fisik", value: "82%", keterangan: "Rata-rata seluruh OPD" },
      { label: "Realisasi Keuangan", value: "74.5%", keterangan: "Semester II 2024" },
      { label: "Nilai SAKIP", value: "A", keterangan: "Sangat Baik" },
      { label: "OPD On-Track", value: "85%", keterangan: "17 dari 20 OPD" },
    ],
  },
  "sda-berkelanjutan": {
    judul: "SDA Berkelanjutan",
    subjudul: "Pilar 3 — Ketahanan Pangan & Lingkungan",
    deskripsi: "Menjaga kelestarian sumber daya alam Badung melalui ketahanan pangan, pengelolaan lingkungan hidup, dan pengembangan energi terbarukan.",
    icon: Leaf,
    color: "bg-emerald-500",
    colorBg: "bg-emerald-50",
    colorText: "text-emerald-600",
    visi: "Kabupaten Badung yang hijau, lestari, dan berdaulat pangan dengan pengelolaan SDA yang berkelanjutan untuk generasi mendatang.",
    sasaran: [
      "Ruang Terbuka Hijau minimal 30% dari wilayah",
      "Pengelolaan sampah mencapai 85%",
      "Kontribusi energi terbarukan 25% dari total energi",
      "Ketersediaan pangan pokok 100% tercukupi",
    ],
    program: [
      { nama: "Program Ketahanan Pangan", status: "berjalan", progress: 75, deskripsi: "Stabilisasi harga dan ketersediaan pangan pokok di seluruh kecamatan." },
      { nama: "Pengelolaan Sampah Terpadu", status: "berjalan", progress: 68, deskripsi: "Sistem pengelolaan sampah dari hulu ke hilir dengan prinsip reduce-reuse-recycle." },
      { nama: "Taman Kota & RTH", status: "selesai", progress: 100, deskripsi: "Pembangunan dan pemeliharaan ruang terbuka hijau publik." },
      { nama: "Solar Panel Program", status: "berjalan", progress: 45, deskripsi: "Instalasi panel surya di gedung-gedung pemerintahan." },
      { nama: "Urban Farming Initiative", status: "rencana", progress: 20, deskripsi: "Program pertanian perkotaan untuk ketahanan pangan lokal." },
    ],
    capaian: [
      { label: "RTH Terwujud", value: "34%", keterangan: "Melebihi target 30%" },
      { label: "Pengelolaan Sampah", value: "78%", keterangan: "Target: 85%" },
      { label: "Energi Terbarukan", value: "12%", keterangan: "Target: 25%" },
      { label: "Harga Pangan Stabil", value: "92%", keterangan: "Komoditas terjaga" },
    ],
  },
  "pengadaan-transparan": {
    judul: "Pengadaan Transparan",
    subjudul: "Pilar 4 — e-Procurement & Akuntabilitas",
    deskripsi: "Mewujudkan pengadaan barang dan jasa yang transparan, akuntabel, dan efisien melalui LPSE, e-Procurement, dan pembinaan aparatur pengadaan.",
    icon: ShieldCheck,
    color: "bg-blue-500",
    colorBg: "bg-blue-50",
    colorText: "text-blue-600",
    visi: "Pengadaan barang dan jasa pemerintah yang bersih, transparan, dan memberikan nilai terbaik bagi masyarakat Badung.",
    sasaran: [
      "100% pengadaan melalui e-Procurement",
      "Efisiensi anggaran pengadaan minimal 10%",
      "Zero temuan material dari BPK terkait pengadaan",
      "Seluruh pokja ULP tersertifikasi",
    ],
    program: [
      { nama: "e-Procurement System", status: "selesai", progress: 100, deskripsi: "Sistem pengadaan elektronik terintegrasi dengan LPSE nasional." },
      { nama: "Sertifikasi Pokja ULP", status: "berjalan", progress: 88, deskripsi: "Program sertifikasi untuk seluruh anggota kelompok kerja unit layanan pengadaan." },
      { nama: "Monitoring Kontrak Digital", status: "berjalan", progress: 70, deskripsi: "Sistem monitoring pelaksanaan kontrak secara digital." },
      { nama: "Whistleblowing System", status: "berjalan", progress: 55, deskripsi: "Kanal pelaporan penyimpangan pengadaan yang aman dan rahasia." },
      { nama: "Vendor Rating System", status: "rencana", progress: 25, deskripsi: "Sistem penilaian kinerja penyedia barang dan jasa." },
    ],
    capaian: [
      { label: "e-Procurement", value: "100%", keterangan: "Seluruh paket via LPSE" },
      { label: "Efisiensi", value: "12.3%", keterangan: "Penghematan anggaran" },
      { label: "Pokja Tersertifikasi", value: "88%", keterangan: "Target: 100%" },
      { label: "Temuan BPK", value: "0", keterangan: "Zero material findings" },
    ],
  },
};

const statusConfig = {
  selesai: { label: "Selesai", color: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
  berjalan: { label: "Berjalan", color: "bg-amber-100 text-amber-700", icon: Clock },
  rencana: { label: "Rencana", color: "bg-blue-100 text-blue-700", icon: FileText },
};

const pilarIcons: Record<string, LucideIcon> = {
  "ekonomi-berdaya": Building2,
  "pembangunan-terukur": Briefcase,
  "sda-berkelanjutan": Sprout,
  "pengadaan-transparan": Scale,
};

export async function generateStaticParams() {
  return Object.keys(pilarData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = pilarData[slug];
  if (!data) return {};
  return {
    title: `${data.judul} — GERBANG EKBANG`,
    description: data.deskripsi,
  };
}

export default async function PilarDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = pilarData[slug];
  if (!data) notFound();

  const Icon = data.icon;
  const totalProgram = data.program.length;
  const selesai = data.program.filter((p) => p.status === "selesai").length;
  const avgProgress = Math.round(data.program.reduce((a, b) => a + b.progress, 0) / totalProgram);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative bg-gradient-to-br from-ekbang-bg via-ekbang-darker to-ekbang-dark text-white py-14 md:py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none" style={{ background: "radial-gradient(circle, var(--ekbang) 0%, transparent 70%)" }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-white/50 text-sm mb-8 flex-wrap">
            <Link href="/" className="hover:text-white/80 transition-colors">Beranda</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <Link href="/gerbang-ekbang" className="hover:text-white/80 transition-colors">Gerbang Ekbang</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/80">{data.judul}</span>
          </nav>

          <div className="flex items-start gap-5">
            <div className={`w-16 h-16 rounded-2xl ${data.color} flex items-center justify-center shadow-lg shrink-0`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-ekbang-light text-xs font-bold uppercase tracking-widest mb-1">{data.subjudul}</p>
              <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">{data.judul}</h1>
              <p className="mt-3 text-white/55 text-sm leading-relaxed max-w-2xl">{data.deskripsi}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {data.capaian.map((c, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <p className="text-gray-500 text-xs font-medium mb-2">{c.label}</p>
                <p className="text-2xl md:text-3xl font-extrabold text-gray-900">{c.value}</p>
                <p className={`text-xs font-semibold mt-1 ${data.colorText}`}>{c.keterangan}</p>
              </div>
            ))}
          </div>

          <div className={`rounded-2xl ${data.colorBg} border border-gray-100 p-6 mb-12`}>
            <div className="flex items-center gap-2 mb-3">
              <Target className={`w-5 h-5 ${data.colorText}`} />
              <h2 className="font-bold text-gray-900">Visi & Sasaran</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{data.visi}</p>
            <div className="space-y-2">
              {data.sasaran.map((s, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className={`w-4 h-4 mt-0.5 ${data.colorText} shrink-0`} />
                  <p className="text-gray-700 text-sm">{s}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">Program & Kegiatan</h2>
                <p className="text-gray-500 text-xs mt-1">{selesai} dari {totalProgram} program selesai — Rata-rata progress {avgProgress}%</p>
              </div>
              <div className={`px-3 py-1.5 rounded-full ${data.colorBg} ${data.colorText} text-xs font-bold`}>
                {avgProgress}% Overall
              </div>
            </div>
            <div className="space-y-4">
              {data.program.map((p, i) => {
                const cfg = statusConfig[p.status];
                const StatusIcon = cfg.icon;
                return (
                  <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-gray-900 text-sm">{p.nama}</h3>
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {cfg.label}
                      </span>
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3">{p.deskripsi}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${p.status === "selesai" ? "bg-emerald-500" : p.status === "berjalan" ? "bg-amber-500" : "bg-blue-400"}`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-gray-600 w-10 text-right">{p.progress}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/gerbang-ekbang"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ekbang hover:bg-ekbang-light text-ekbang-bg font-bold text-sm transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Kembali ke Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
