"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp, BarChart3, Leaf, ShieldCheck,
  ChevronRight, ArrowRight, ArrowUpRight, ArrowDownRight,
  MapPin, ExternalLink, Users,
  Droplets, Zap, TreePine,
  Trophy, Medal, Award, Star, Share2, Download, Calendar,
  CheckCircle2, Clock, Target, MessageSquare, Send,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
  AreaChart, Area,
} from "recharts";

function useCountUp(target: number, duration = 2000, start = false, decimals = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const factor = Math.pow(10, decimals);
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.round(progress * target * factor) / factor);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start, decimals]);
  return count;
}

function AnimatedStat({ value, label, prefix = "", suffix = "", decimals = 0, trend, trendLabel }: {
  value: number; label: string; prefix?: string; suffix?: string; decimals?: number;
  trend?: "up" | "down"; trendLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const count = useCountUp(value, 1800, started, decimals);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-gray-500 text-xs font-medium mb-2">{label}</p>
      <p className="text-2xl md:text-3xl font-extrabold text-gray-900">
        {prefix}{decimals > 0 ? count.toFixed(decimals) : count}{suffix}
      </p>
      {trend && trendLabel && (
        <div className={`flex items-center gap-1 mt-2 text-xs font-semibold ${trend === "up" ? "text-emerald-600" : "text-red-500"}`}>
          {trend === "up" ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          {trendLabel}
        </div>
      )}
    </div>
  );
}

function StarRating({ rating, onRate }: { rating: number; onRate: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          onClick={() => onRate(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="p-0.5 transition-transform hover:scale-110"
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              n <= (hover || rating) ? "text-amber-400 fill-amber-400" : "text-gray-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

const CHART_COLORS = ["#1a3a6b", "#2a5298", "#15325c", "#0f2347", "#0a1a3a", "#4a7ad4", "#6b9be0"];

const realisasiAnggaran = [
  { nama: "Perekonomian", target: 8.5, realisasi: 7.2 },
  { nama: "Adm. Pembangunan", target: 12.3, realisasi: 10.1 },
  { nama: "SDA", target: 6.8, realisasi: 5.9 },
  { nama: "PBJ", target: 4.2, realisasi: 3.8 },
];

const komposisiPDRB = [
  { nama: "Pariwisata & Akomodasi", value: 32 },
  { nama: "Perdagangan", value: 18 },
  { nama: "Konstruksi", value: 14 },
  { nama: "Pertanian", value: 10 },
  { nama: "Industri Pengolahan", value: 9 },
  { nama: "Jasa Lainnya", value: 17 },
];

const trendEkonomi = [
  { tahun: "2020", pertumbuhan: -2.1, investasi: 3.2 },
  { tahun: "2021", pertumbuhan: 1.8, investasi: 4.1 },
  { tahun: "2022", pertumbuhan: 4.5, investasi: 5.8 },
  { tahun: "2023", pertumbuhan: 5.2, investasi: 7.2 },
  { tahun: "2024", pertumbuhan: 5.8, investasi: 8.9 },
  { tahun: "2025*", pertumbuhan: 6.1, investasi: 10.5 },
];

const realisasiOPD = [
  { opd: "Dinas PUPR", fisik: 87, keuangan: 78 },
  { opd: "Dinas Pariwisata", fisik: 92, keuangan: 85 },
  { opd: "Dinas Pertanian", fisik: 75, keuangan: 68 },
  { opd: "Dinas Perdagangan", fisik: 81, keuangan: 74 },
  { opd: "Dinas LHK", fisik: 69, keuangan: 62 },
  { opd: "Dinas Koperasi UMKM", fisik: 88, keuangan: 80 },
];

const hargaKomoditas = [
  { komoditas: "Beras Medium", harga: "Rp 13.500", satuan: "/kg", trend: "up" as const, perubahan: "+2.1%" },
  { komoditas: "Cabai Merah", harga: "Rp 45.000", satuan: "/kg", trend: "down" as const, perubahan: "-8.5%" },
  { komoditas: "Bawang Merah", harga: "Rp 38.000", satuan: "/kg", trend: "up" as const, perubahan: "+3.2%" },
  { komoditas: "Daging Ayam", harga: "Rp 36.000", satuan: "/kg", trend: "down" as const, perubahan: "-1.4%" },
  { komoditas: "Telur Ayam", harga: "Rp 28.500", satuan: "/kg", trend: "up" as const, perubahan: "+1.8%" },
  { komoditas: "Minyak Goreng", harga: "Rp 18.000", satuan: "/ltr", trend: "down" as const, perubahan: "-0.5%" },
];

const indikatorLingkungan = [
  { label: "Ruang Terbuka Hijau", value: 34, target: 30, unit: "%", icon: TreePine },
  { label: "Pengelolaan Sampah", value: 78, target: 85, unit: "%", icon: Droplets },
  { label: "Energi Terbarukan", value: 12, target: 25, unit: "%", icon: Zap },
];

const pilar = [
  {
    icon: TrendingUp,
    judul: "Ekonomi Berdaya",
    deskripsi: "Penguatan BUMD, fasilitasi investasi, dan pengembangan ekonomi kreatif berbasis kearifan lokal.",
    color: "bg-primary",
    slug: "ekonomi-berdaya",
  },
  {
    icon: BarChart3,
    judul: "Pembangunan Terukur",
    deskripsi: "Monitoring realisasi pembangunan, transparansi anggaran, dan evaluasi kinerja OPD.",
    color: "bg-primary-light",
    slug: "pembangunan-terukur",
  },
  {
    icon: Leaf,
    judul: "SDA Berkelanjutan",
    deskripsi: "Ketahanan pangan, pengelolaan lingkungan, dan pengembangan energi terbarukan.",
    color: "bg-emerald-500",
    slug: "sda-berkelanjutan",
  },
  {
    icon: ShieldCheck,
    judul: "Pengadaan Transparan",
    deskripsi: "LPSE, e-Procurement yang akuntabel, dan pembinaan aparatur pengadaan.",
    color: "bg-blue-500",
    slug: "pengadaan-transparan",
  },
];

const timelineData = [
  {
    kuartal: "Q1 2024",
    judul: "Perencanaan & Musrenbang",
    status: "selesai" as const,
    items: ["Musrenbang Kecamatan & Kabupaten", "Penyusunan KUA-PPAS", "Penetapan Prioritas Pembangunan"],
  },
  {
    kuartal: "Q2 2024",
    judul: "Pelaksanaan Awal",
    status: "selesai" as const,
    items: ["Lelang Paket Pekerjaan", "Kick-off Proyek Infrastruktur", "Distribusi Dana Desa"],
  },
  {
    kuartal: "Q3 2024",
    judul: "Monitoring & Evaluasi",
    status: "berjalan" as const,
    items: ["Evaluasi Realisasi Semester I", "Penyesuaian Anggaran (P-APBD)", "Monitoring Lapangan"],
  },
  {
    kuartal: "Q4 2024",
    judul: "Finalisasi & Pelaporan",
    status: "rencana" as const,
    items: ["Penyelesaian Proyek Fisik", "Laporan Pertanggungjawaban", "Perencanaan TA 2025"],
  },
];

const leaderboardOPD = [
  { rank: 1, opd: "Dinas Pariwisata", skor: 92, fisik: 92, keuangan: 85, trend: "up" as const },
  { rank: 2, opd: "Dinas Koperasi UMKM", skor: 88, fisik: 88, keuangan: 80, trend: "up" as const },
  { rank: 3, opd: "Dinas PUPR", skor: 87, fisik: 87, keuangan: 78, trend: "up" as const },
  { rank: 4, opd: "Dinas Perdagangan", skor: 81, fisik: 81, keuangan: 74, trend: "down" as const },
  { rank: 5, opd: "Dinas Pertanian", skor: 75, fisik: 75, keuangan: 68, trend: "up" as const },
  { rank: 6, opd: "Dinas LHK", skor: 69, fisik: 69, keuangan: 62, trend: "down" as const },
];

const targetRPJMD = [
  { indikator: "Pertumbuhan Ekonomi", target: 6.5, realisasi: 5.8, satuan: "%" },
  { indikator: "Tingkat Kemiskinan", target: 1.5, realisasi: 1.62, satuan: "%", invert: true },
  { indikator: "Pengangguran Terbuka", target: 1.4, realisasi: 1.62, satuan: "%", invert: true },
  { indikator: "IPM (Indeks Pembangunan Manusia)", target: 83, realisasi: 81.2, satuan: "" },
  { indikator: "Investasi (Triliun)", target: 12, realisasi: 8.9, satuan: "T" },
  { indikator: "Nilai SAKIP", target: 90, realisasi: 85, satuan: "" },
];

const scorecardCategories = [
  { id: "infrastruktur", label: "Infrastruktur & Jalan", icon: "road" },
  { id: "ekonomi", label: "Pertumbuhan Ekonomi", icon: "chart" },
  { id: "lingkungan", label: "Lingkungan Hidup", icon: "leaf" },
  { id: "pelayanan", label: "Pelayanan Publik", icon: "service" },
  { id: "transparansi", label: "Transparansi Anggaran", icon: "shield" },
];

const rankIcons = [Trophy, Medal, Award];

export default function GerbangEkbangPage() {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [aspirasi, setAspirasi] = useState("");

  const handleRate = (id: string, value: number) => {
    setRatings((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmitScorecard = () => {
    if (Object.keys(ratings).length > 0) {
      setSubmitted(true);
    }
  };

  const avgRating = Object.values(ratings).length > 0
    ? (Object.values(ratings).reduce((a, b) => a + b, 0) / Object.values(ratings).length).toFixed(1)
    : "0.0";

  return (
    <div className="min-h-screen bg-gray-50">

      <section className="relative bg-gradient-to-br from-ekbang-bg via-ekbang-darker to-ekbang-dark text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 80' fill='none'%3E%3Cpath d='M0 40 Q25 10 50 40 Q75 70 100 40 Q125 10 150 40 Q175 70 200 40 Q225 10 250 40 Q275 70 300 40 Q325 10 350 40 Q375 70 400 40' stroke='%23fbbf24' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "400px 80px",
          }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, var(--ekbang) 0%, transparent 70%)" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-white/50 text-sm mb-8 flex-wrap">
            <Link href="/" className="hover:text-white/80 transition-colors">Beranda</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/80">Gerbang Ekbang</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <Image src="/logo-ekbang-icon.png" alt="Logo GERBANG EKBANG" width={56} height={56} className="w-14 h-14 object-contain drop-shadow-lg" />
                <span className="px-3 py-1.5 rounded-full bg-ekbang/20 text-ekbang-light text-xs font-bold tracking-wider border border-ekbang/30">
                  Inovasi Asisten Perekonomian & Pembangunan
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                GERBANG <span className="text-ekbang-light">EKBANG</span>
              </h1>
              <p className="mt-3 text-ekbang-light/90 text-xl md:text-2xl font-semibold">
                Gerakan Pembangunan Ekonomi Bangkit
              </p>
              <p className="mt-3 text-white/55 text-base leading-relaxed max-w-lg">
                Portal data dan inovasi Asisten Perekonomian dan Pembangunan Setda Kabupaten Badung. Transparansi pembangunan ekonomi untuk masyarakat dan ASN.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#dashboard" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ekbang hover:bg-ekbang-light text-ekbang-bg font-bold text-sm transition-colors shadow-lg shadow-ekbang-bg/40">
                  Lihat Dashboard
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#pilar" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:border-ekbang-light/50 hover:bg-white/5 text-white font-semibold text-sm transition-colors">
                  4 Pilar Program
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-64 h-72 md:w-72 md:h-80 rounded-3xl overflow-hidden ring-4 ring-ekbang-light/20 shadow-2xl">
                  <div className="w-full h-full bg-ekbang-darker/60 relative">
                    <Image src="/asisten-2.png" alt="Dr. Ir. I Made Agus Aryawan, S.T., M.T." fill className="object-cover object-top" sizes="288px" />
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-ekbang text-ekbang-bg rounded-2xl px-4 py-3 shadow-xl">
                  <p className="text-xs font-bold leading-tight">Dr. Ir. I Made Agus Aryawan, S.T., M.T.</p>
                  <p className="text-[10px] font-medium opacity-80 leading-tight mt-0.5">Asisten Perekonomian & Pembangunan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="dashboard" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-ekbang" />
              <span className="text-ekbang-dark text-xs font-bold uppercase tracking-widest">Dashboard Ekonomi</span>
              <div className="h-px w-8 bg-ekbang" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Indikator Ekonomi Badung
            </h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Data indikator ekonomi Kabupaten Badung tahun 2024 (data ilustrasi).
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <AnimatedStat value={42.8} label="PDRB (Triliun)" prefix="Rp " suffix="T" decimals={1} trend="up" trendLabel="+5.8% dari 2023" />
            <AnimatedStat value={5.8} label="Pertumbuhan Ekonomi" suffix="%" decimals={1} trend="up" trendLabel="+0.6% dari 2023" />
            <AnimatedStat value={8.9} label="Investasi (Triliun)" prefix="Rp " suffix="T" decimals={1} trend="up" trendLabel="+23.6% dari 2023" />
            <AnimatedStat value={1.62} label="Tingkat Pengangguran" suffix="%" decimals={2} trend="down" trendLabel="-0.18% dari 2023" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-1">Realisasi Anggaran per Bagian</h3>
              <p className="text-gray-400 text-xs mb-4">Target vs Realisasi (Miliar Rupiah) — 2024</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={realisasiAnggaran} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="nama" tick={{ fontSize: 11, fill: "#6b7280" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
                    <Bar dataKey="target" name="Target" fill="#6b9be0" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="realisasi" name="Realisasi" fill="#1a3a6b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-1">Komposisi PDRB Kabupaten Badung</h3>
              <p className="text-gray-400 text-xs mb-4">Berdasarkan sektor lapangan usaha — 2024</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={komposisiPDRB} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" nameKey="nama" label={({ value }) => `${value}%`} labelLine={false} style={{ fontSize: 10, fontWeight: 700 }}>
                      {komposisiPDRB.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                    </Pie>
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 text-sm mb-1">Trend Pertumbuhan Ekonomi & Investasi</h3>
            <p className="text-gray-400 text-xs mb-4">Pertumbuhan ekonomi (%) dan investasi (Triliun Rp) — 2020–2025</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendEkonomi}>
                  <defs>
                    <linearGradient id="gradPertumbuhan" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1a3a6b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1a3a6b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradInvestasi" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="tahun" tick={{ fontSize: 11, fill: "#6b7280" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
                  <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="pertumbuhan" name="Pertumbuhan (%)" stroke="#1a3a6b" strokeWidth={2.5} fill="url(#gradPertumbuhan)" dot={{ r: 4, fill: "#1a3a6b" }} />
                  <Area type="monotone" dataKey="investasi" name="Investasi (T Rp)" stroke="#3b82f6" strokeWidth={2.5} fill="url(#gradInvestasi)" dot={{ r: 4, fill: "#3b82f6" }} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section id="pilar" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-ekbang" />
              <span className="text-ekbang-dark text-xs font-bold uppercase tracking-widest">Fondasi Program</span>
              <div className="h-px w-8 bg-ekbang" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">4 Pilar GERBANG EKBANG</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pilar.map((p, i) => {
              const Icon = p.icon;
              return (
                <Link key={i} href={`/gerbang-ekbang/pilar/${p.slug}`} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all group">
                  <div className={`w-12 h-12 rounded-xl ${p.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{p.judul}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{p.deskripsi}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-ekbang-dark group-hover:text-ekbang transition-colors">
                    Lihat Detail <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="timeline" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-ekbang" />
              <span className="text-ekbang-dark text-xs font-bold uppercase tracking-widest">Timeline Pembangunan</span>
              <div className="h-px w-8 bg-ekbang" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Progress Pembangunan 2024</h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Tahapan pembangunan per kuartal tahun anggaran 2024 (data ilustrasi).
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-8">
              {timelineData.map((item, i) => {
                const isLeft = i % 2 === 0;
                const statusColor = item.status === "selesai" ? "bg-emerald-500" : item.status === "berjalan" ? "bg-amber-500" : "bg-gray-300";
                const statusLabel = item.status === "selesai" ? "Selesai" : item.status === "berjalan" ? "Berjalan" : "Rencana";
                const StatusIcon = item.status === "selesai" ? CheckCircle2 : item.status === "berjalan" ? Clock : Calendar;
                return (
                  <div key={i} className={`relative flex items-start gap-4 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`hidden md:block md:w-1/2 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}>
                      <div className={`bg-white rounded-2xl border border-gray-100 p-5 shadow-sm inline-block ${isLeft ? "ml-auto" : "mr-auto"} max-w-md`}>
                        <div className={`flex items-center gap-2 mb-2 ${isLeft ? "justify-end" : "justify-start"}`}>
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                            item.status === "selesai" ? "bg-emerald-100 text-emerald-700" : item.status === "berjalan" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-500"
                          }`}>
                            <StatusIcon className="w-3 h-3" />
                            {statusLabel}
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm mb-1">{item.judul}</h3>
                        <ul className="space-y-1">
                          {item.items.map((it, j) => (
                            <li key={j} className="text-gray-500 text-xs flex items-start gap-1.5">
                              <span className={`w-1 h-1 rounded-full mt-1.5 shrink-0 ${item.status === "selesai" ? "bg-emerald-400" : item.status === "berjalan" ? "bg-amber-400" : "bg-gray-300"}`} />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                      <div className={`w-8 h-8 rounded-full ${statusColor} flex items-center justify-center ring-4 ring-white shadow-sm`}>
                        <span className="text-white text-xs font-bold">{item.kuartal.split(" ")[0]}</span>
                      </div>
                    </div>

                    <div className="md:hidden pl-12 flex-1">
                      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold text-gray-400">{item.kuartal}</span>
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                            item.status === "selesai" ? "bg-emerald-100 text-emerald-700" : item.status === "berjalan" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-500"
                          }`}>
                            <StatusIcon className="w-3 h-3" />
                            {statusLabel}
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm mb-1">{item.judul}</h3>
                        <ul className="space-y-1">
                          {item.items.map((it, j) => (
                            <li key={j} className="text-gray-500 text-xs flex items-start gap-1.5">
                              <span className={`w-1 h-1 rounded-full mt-1.5 shrink-0 ${item.status === "selesai" ? "bg-emerald-400" : item.status === "berjalan" ? "bg-amber-400" : "bg-gray-300"}`} />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="hidden md:block md:w-1/2">
                      <div className={`${isLeft ? "pl-12" : "pr-12"}`}>
                        <span className="text-sm font-bold text-gray-400">{item.kuartal}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="leaderboard" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-widest">Leaderboard OPD</span>
              <div className="h-px w-8 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Ranking Kinerja OPD</h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Peringkat realisasi pembangunan perangkat daerah berdasarkan skor komposit fisik & keuangan (data ilustrasi).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {leaderboardOPD.slice(0, 3).map((item, i) => {
              const RankIcon = rankIcons[i];
              const colors = [
                "from-primary-light to-primary ring-primary-lighter",
                "from-gray-300 to-gray-500 ring-gray-200",
                "from-blue-400 to-blue-600 ring-blue-200",
              ];
              return (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center relative overflow-hidden">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${colors[i]} ring-4 flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                    <RankIcon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-xs font-bold text-gray-400 mb-1">#{item.rank}</p>
                  <h3 className="font-extrabold text-gray-900 text-base mb-2">{item.opd}</h3>
                  <div className="text-3xl font-extrabold text-ekbang mb-1">{item.skor}</div>
                  <p className="text-gray-400 text-xs">Skor Komposit</p>
                  <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-gray-100">
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Fisik</p>
                      <p className="text-sm font-bold text-gray-700">{item.fisik}%</p>
                    </div>
                    <div className="w-px h-6 bg-gray-100" />
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Keuangan</p>
                      <p className="text-sm font-bold text-gray-700">{item.keuangan}%</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/60">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">Rank</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">OPD</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Fisik</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Keuangan</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Skor</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Trend</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardOPD.map((item, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-3.5">
                      <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                        i === 0 ? "bg-blue-100 text-blue-700" : i === 1 ? "bg-gray-100 text-gray-600" : i === 2 ? "bg-blue-50 text-blue-600" : "bg-gray-50 text-gray-500"
                      }`}>
                        {item.rank}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-gray-900">{item.opd}</td>
                    <td className="px-6 py-3.5 text-center text-gray-700">{item.fisik}%</td>
                    <td className="px-6 py-3.5 text-center text-gray-700">{item.keuangan}%</td>
                    <td className="px-6 py-3.5 text-center font-bold text-ekbang-dark">{item.skor}</td>
                    <td className="px-6 py-3.5 text-center">
                      <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${item.trend === "up" ? "text-emerald-600" : "text-red-500"}`}>
                        {item.trend === "up" ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="pembangunan" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-widest">Pantau Pembangunan</span>
              <div className="h-px w-8 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Realisasi Pembangunan OPD</h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Progress realisasi fisik dan keuangan perangkat daerah tahun anggaran 2024 (data ilustrasi).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {realisasiOPD.map((item, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold text-gray-900 text-sm">{item.opd}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.fisik >= 80 ? "bg-emerald-50 text-emerald-700" : item.fisik >= 60 ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>
                      {item.fisik >= 80 ? "Baik" : item.fisik >= 60 ? "Cukup" : "Perlu Perhatian"}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                        <span>Fisik</span>
                        <span className="font-semibold text-gray-700">{item.fisik}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-ekbang rounded-full transition-all duration-700" style={{ width: `${item.fisik}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                        <span>Keuangan</span>
                        <span className="font-semibold text-gray-700">{item.keuangan}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full transition-all duration-700" style={{ width: `${item.keuangan}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-1">Perbandingan Realisasi per OPD</h3>
              <p className="text-gray-400 text-xs mb-4">Realisasi Fisik vs Keuangan (%)</p>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={realisasiOPD} layout="vertical" barGap={2}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#6b7280" }} />
                    <YAxis type="category" dataKey="opd" width={130} tick={{ fontSize: 11, fill: "#6b7280" }} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
                    <Bar dataKey="fisik" name="Fisik (%)" fill="#1a3a6b" radius={[0, 4, 4, 0]} barSize={14} />
                    <Bar dataKey="keuangan" name="Keuangan (%)" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={14} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="rpjmd" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-blue-500" />
              <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Target RPJMD</span>
              <div className="h-px w-8 bg-blue-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Capaian vs Target RPJMD</h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Progress pencapaian indikator utama pembangunan terhadap target RPJMD 2021–2026 (data ilustrasi).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {targetRPJMD.map((item, i) => {
              const pct = Math.min((item.realisasi / item.target) * 100, 100);
              const isInvert = "invert" in item && item.invert;
              const isGood = isInvert ? item.realisasi <= item.target : item.realisasi >= item.target;
              const isClose = isInvert
                ? item.realisasi <= item.target * 1.15
                : item.realisasi >= item.target * 0.85;
              const barColor = isGood ? "bg-emerald-500" : isClose ? "bg-amber-500" : "bg-red-500";
              const textColor = isGood ? "text-emerald-600" : isClose ? "text-amber-600" : "text-red-500";
              return (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold text-gray-900 text-sm">{item.indikator}</p>
                    <Target className={`w-4 h-4 ${textColor}`} />
                  </div>
                  <div className="flex items-end gap-2 mb-3">
                    <span className={`text-2xl font-extrabold ${textColor}`}>{item.realisasi}{item.satuan}</span>
                    <span className="text-gray-400 text-xs mb-1">/ {item.target}{item.satuan} target</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                    <div className={`h-full rounded-full ${barColor} transition-all duration-700`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{pct.toFixed(0)}% tercapai</span>
                    <span className={`text-xs font-bold ${isGood ? "text-emerald-600" : "text-amber-600"}`}>
                      {isGood ? "On Track" : "Perlu Akselerasi"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pangan" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-emerald-500" />
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">SDA & Ketahanan Pangan</span>
              <div className="h-px w-8 bg-emerald-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Pangan & Lingkungan</h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Monitoring harga komoditas pangan dan indikator lingkungan Kabupaten Badung (data ilustrasi).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 pt-5 pb-3">
                <h3 className="font-bold text-gray-900 text-sm">Harga Komoditas Pangan</h3>
                <p className="text-gray-400 text-xs">Update: Februari 2026</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-t border-b border-gray-100 bg-gray-50/60">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Komoditas</th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Harga</th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Perubahan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hargaKomoditas.map((item, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-3.5 font-medium text-gray-900">{item.komoditas}</td>
                        <td className="px-6 py-3.5 text-right text-gray-700">{item.harga}<span className="text-gray-400 text-xs">{item.satuan}</span></td>
                        <td className="px-6 py-3.5 text-right">
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold ${item.trend === "up" ? "text-red-500" : "text-emerald-600"}`}>
                            {item.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {item.perubahan}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-bold text-gray-900 text-sm">Indikator Lingkungan</h3>
              {indikatorLingkungan.map((item, i) => {
                const Icon = item.icon;
                const pct = Math.min((item.value / item.target) * 100, 100);
                const isAchieved = item.value >= item.target;
                return (
                  <div key={i} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${isAchieved ? "bg-emerald-50" : "bg-amber-50"}`}>
                        <Icon className={`w-4.5 h-4.5 ${isAchieved ? "text-emerald-600" : "text-amber-600"}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                        <p className="text-gray-400 text-xs">Target: {item.target}{item.unit}</p>
                      </div>
                      <span className={`text-lg font-extrabold ${isAchieved ? "text-emerald-600" : "text-amber-600"}`}>
                        {item.value}{item.unit}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${isAchieved ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="infografis" className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-ekbang" />
              <span className="text-ekbang-dark text-xs font-bold uppercase tracking-widest">Bagikan</span>
              <div className="h-px w-8 bg-ekbang" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Infografis Pembangunan</h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Ringkasan pencapaian pembangunan Kabupaten Badung yang dapat dibagikan ke media sosial.
            </p>
          </div>

          <div className="bg-gradient-to-br from-ekbang-bg via-ekbang-darker to-ekbang-dark rounded-3xl p-8 md:p-10 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/logo-ekbang-icon.png" alt="Logo" width={40} height={40} className="w-10 h-10 object-contain" />
              <div>
                <p className="font-extrabold text-lg leading-tight">GERBANG EKBANG</p>
                <p className="text-ekbang-light text-xs">Kabupaten Badung — 2024</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                <p className="text-2xl md:text-3xl font-extrabold text-ekbang-light">Rp 42.8T</p>
                <p className="text-white/60 text-xs mt-1">PDRB</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                <p className="text-2xl md:text-3xl font-extrabold text-ekbang-light">5.8%</p>
                <p className="text-white/60 text-xs mt-1">Pertumbuhan</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                <p className="text-2xl md:text-3xl font-extrabold text-ekbang-light">Rp 8.9T</p>
                <p className="text-white/60 text-xs mt-1">Investasi</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                <p className="text-2xl md:text-3xl font-extrabold text-ekbang-light">1.62%</p>
                <p className="text-white/60 text-xs mt-1">Pengangguran</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {pilar.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div key={i} className="bg-white/5 rounded-lg p-3 text-center border border-white/10">
                    <Icon className="w-5 h-5 text-ekbang-light mx-auto mb-1" />
                    <p className="text-xs font-semibold text-white/80">{p.judul}</p>
                  </div>
                );
              })}
            </div>

            <p className="text-white/30 text-xs text-center">setda.badungkab.go.id/gerbang-ekbang</p>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: "GERBANG EKBANG — Kabupaten Badung",
                    text: "Lihat pencapaian pembangunan ekonomi Kabupaten Badung: PDRB Rp 42.8T, Pertumbuhan 5.8%, Investasi Rp 8.9T",
                    url: window.location.href,
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ekbang hover:bg-ekbang-light text-ekbang-bg font-bold text-sm transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Bagikan
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-100 text-gray-700 font-semibold text-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              Cetak / PDF
            </button>
          </div>
        </div>
      </section>

      <section id="scorecard" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-emerald-500" />
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Citizen Scorecard</span>
              <div className="h-px w-8 bg-emerald-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Nilai Kinerja Pembangunan</h2>
            <p className="mt-2 text-gray-500 text-sm max-w-xl mx-auto">
              Berikan penilaian Anda terhadap kinerja pembangunan Kabupaten Badung. Suara Anda penting untuk perbaikan.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <h3 className="font-extrabold text-gray-900 text-lg mb-2">Terima Kasih!</h3>
              <p className="text-gray-600 text-sm mb-3">
                Penilaian Anda telah tercatat. Rata-rata skor Anda: <span className="font-bold text-emerald-600">{avgRating}/5.0</span>
              </p>
              <p className="text-gray-400 text-xs">
                Masukan Anda membantu kami meningkatkan kualitas pembangunan Kabupaten Badung.
              </p>
              <button
                onClick={() => { setSubmitted(false); setRatings({}); setAspirasi(""); }}
                className="mt-4 text-sm text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
              >
                Isi Ulang Penilaian
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
              <div className="space-y-5">
                {scorecardCategories.map((cat) => (
                  <div key={cat.id} className="flex items-center justify-between gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <p className="font-semibold text-gray-900 text-sm">{cat.label}</p>
                    <StarRating
                      rating={ratings[cat.id] || 0}
                      onRate={(v) => handleRate(cat.id, v)}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Aspirasi & Saran (opsional)
                </label>
                <textarea
                  value={aspirasi}
                  onChange={(e) => setAspirasi(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-ekbang/30 focus:border-ekbang resize-none"
                  placeholder="Tuliskan aspirasi atau saran Anda untuk pembangunan Badung..."
                />
              </div>

              <div className="flex items-center justify-between mt-6">
                <p className="text-gray-400 text-xs">
                  {Object.keys(ratings).length}/{scorecardCategories.length} kategori dinilai
                </p>
                <button
                  onClick={handleSubmitScorecard}
                  disabled={Object.keys(ratings).length === 0}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold text-sm transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Kirim Penilaian
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-ekbang-bg via-ekbang-darker to-ekbang-dark text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-ekbang-light/60" />
            <span className="text-ekbang-light text-xs font-bold uppercase tracking-widest">Akses Layanan</span>
            <div className="h-px w-8 bg-ekbang-light/60" />
          </div>
          <h2 className="text-3xl font-extrabold mb-3">Tautan & Layanan Terkait</h2>
          <p className="text-white/50 text-sm mb-10 max-w-xl mx-auto">
            Akses layanan dan informasi terkait bidang perekonomian dan pembangunan Kabupaten Badung.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <a href="https://lpse.badungkab.go.id" target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-ekbang-light/30 transition-all group">
              <ShieldCheck className="w-8 h-8 text-ekbang-light" />
              <div>
                <p className="font-bold text-sm">LPSE Badung</p>
                <p className="text-white/40 text-xs mt-0.5">Pengadaan Barang & Jasa</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-ekbang-light transition-colors" />
            </a>
            <Link href="/organisasi/asisten-2"
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-ekbang-light/30 transition-all group">
              <Users className="w-8 h-8 text-ekbang-light" />
              <div>
                <p className="font-bold text-sm">Profil Asisten 2</p>
                <p className="text-white/40 text-xs mt-0.5">Struktur Organisasi</p>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-ekbang-light transition-colors" />
            </Link>
            <Link href="/kontak"
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-ekbang-light/30 transition-all group">
              <MapPin className="w-8 h-8 text-ekbang-light" />
              <div>
                <p className="font-bold text-sm">Kontak</p>
                <p className="text-white/40 text-xs mt-0.5">Hubungi Setda Badung</p>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-ekbang-light transition-colors" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
