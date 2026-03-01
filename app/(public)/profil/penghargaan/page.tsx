"use client";

import { useState } from "react";
import { Award, Trophy, Medal } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";


type Level = "Nasional" | "Provinsi" | "Kabupaten";

type Penghargaan = {
  nama: string;
  tahun: string;
  pemberi: string;
  level: Level;
};

const DATA: Penghargaan[] = [
  { nama: "Opini WTP (Wajar Tanpa Pengecualian)", pemberi: "BPK RI", tahun: "2024", level: "Nasional" },
  { nama: "Penghargaan Inovasi Pelayanan Publik Terbaik", pemberi: "Kementerian PANRB", tahun: "2024", level: "Nasional" },
  { nama: "Penghargaan Sistem Pemerintahan Berbasis Elektronik (SPBE) Terbaik", pemberi: "Kemenpan-RB", tahun: "2024", level: "Nasional" },
  { nama: "Penghargaan Transparansi Pengelolaan Keuangan Daerah", pemberi: "Kementerian Keuangan RI", tahun: "2023", level: "Nasional" },
  { nama: "Opini WTP (Wajar Tanpa Pengecualian)", pemberi: "BPK RI", tahun: "2023", level: "Nasional" },
  { nama: "Kabupaten dengan Tata Kelola Pemerintahan Terbaik", pemberi: "Pemerintah Provinsi Bali", tahun: "2023", level: "Provinsi" },
  { nama: "Penghargaan Inovasi Daerah Bidang Administrasi Pemerintahan", pemberi: "Pemerintah Provinsi Bali", tahun: "2022", level: "Provinsi" },
  { nama: "Opini WTP (Wajar Tanpa Pengecualian)", pemberi: "BPK RI", tahun: "2022", level: "Nasional" },
  { nama: "Penghargaan Kabupaten Layak Anak (KLA) Nindya", pemberi: "Kementerian PPPA", tahun: "2022", level: "Nasional" },
  { nama: "Penghargaan Pelayanan Publik Terbaik Provinsi Bali", pemberi: "Pemerintah Provinsi Bali", tahun: "2021", level: "Provinsi" },
  { nama: "Opini WTP (Wajar Tanpa Pengecualian)", pemberi: "BPK RI", tahun: "2021", level: "Nasional" },
  { nama: "Penghargaan Peringkat I LPPD Kabupaten/Kota", pemberi: "Kementerian Dalam Negeri", tahun: "2021", level: "Nasional" },
];

const LEVEL_STYLES: Record<Level, { badge: string; icon: typeof Award; bg: string; ring: string }> = {
  Nasional: {
    badge: "bg-amber-50 text-amber-700 border border-amber-200",
    icon: Trophy,
    bg: "bg-amber-50",
    ring: "ring-amber-200",
  },
  Provinsi: {
    badge: "bg-slate-50 text-slate-600 border border-slate-200",
    icon: Award,
    bg: "bg-slate-50",
    ring: "ring-slate-200",
  },
  Kabupaten: {
    badge: "bg-orange-50 text-orange-700 border border-orange-200",
    icon: Medal,
    bg: "bg-orange-50",
    ring: "ring-orange-200",
  },
};

const TAHUN_OPTIONS = ["Semua", "2024", "2023", "2022", "2021"];

export default function PenghargaanPage() {
  const [activeTahun, setActiveTahun] = useState("Semua");

  const filtered = activeTahun === "Semua" ? DATA : DATA.filter((p) => p.tahun === activeTahun);

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil" },
          { label: "Penghargaan" },
        ]}
        title="Penghargaan"
        subtitle="Sekretariat Daerah Kabupaten Badung"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex items-center gap-2 flex-wrap">
          {TAHUN_OPTIONS.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTahun(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${
                activeTahun === t
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-white text-muted-foreground border-border hover:bg-muted"
              }`}
            >
              {t}
            </button>
          ))}
          <span className="ml-auto text-xs text-muted-foreground">{filtered.length} penghargaan</span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground text-sm">Tidak ada penghargaan untuk tahun ini.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item, i) => {
              const style = LEVEL_STYLES[item.level];
              const Icon = style.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className={`w-12 h-12 rounded-xl ${style.bg} ring-2 ${style.ring} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${style.badge} flex-shrink-0`}>
                      {item.level}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground text-sm leading-snug mb-2">{item.nama}</h3>
                    <p className="text-xs text-muted-foreground">{item.pemberi}</p>
                  </div>
                  <div className="pt-3 border-t border-border flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Tahun</span>
                    <span className="text-sm font-bold text-primary">{item.tahun}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
