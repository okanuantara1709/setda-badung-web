"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp, BarChart3, Leaf, ShieldCheck,
  ChevronRight, ArrowRight, ArrowUpRight, ArrowDownRight,
  MapPin, ExternalLink, Users,
  Droplets, Zap, TreePine,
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

const CHART_COLORS = ["#f59e0b", "#d97706", "#b45309", "#92400e", "#78350f", "#fbbf24", "#fcd34d"];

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
    color: "bg-amber-500",
  },
  {
    icon: BarChart3,
    judul: "Pembangunan Terukur",
    deskripsi: "Monitoring realisasi pembangunan, transparansi anggaran, dan evaluasi kinerja OPD.",
    color: "bg-orange-500",
  },
  {
    icon: Leaf,
    judul: "SDA Berkelanjutan",
    deskripsi: "Ketahanan pangan, pengelolaan lingkungan, dan pengembangan energi terbarukan.",
    color: "bg-emerald-500",
  },
  {
    icon: ShieldCheck,
    judul: "Pengadaan Transparan",
    deskripsi: "LPSE, e-Procurement yang akuntabel, dan pembinaan aparatur pengadaan.",
    color: "bg-blue-500",
  },
];

export default function GerbangEkbangPage() {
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
                    <Bar dataKey="target" name="Target" fill="#fcd34d" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="realisasi" name="Realisasi" fill="#f59e0b" radius={[4, 4, 0, 0]} />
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
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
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
                  <Area type="monotone" dataKey="pertumbuhan" name="Pertumbuhan (%)" stroke="#f59e0b" strokeWidth={2.5} fill="url(#gradPertumbuhan)" dot={{ r: 4, fill: "#f59e0b" }} />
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
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow group">
                  <div className={`w-12 h-12 rounded-xl ${p.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{p.judul}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.deskripsi}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pembangunan" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-600 text-xs font-bold uppercase tracking-widest">Pantau Pembangunan</span>
              <div className="h-px w-8 bg-orange-500" />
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
                    <Bar dataKey="fisik" name="Fisik (%)" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={14} />
                    <Bar dataKey="keuangan" name="Keuangan (%)" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={14} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pangan" className="py-16 bg-gray-50">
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
