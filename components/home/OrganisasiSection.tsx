"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2, Scale, Heart, Megaphone,
  TrendingUp, HardHat, ShoppingCart, Leaf,
  Network, FolderOpen, Handshake, Wallet,
  ArrowRight, ChevronRight,
} from "lucide-react";

const asisten = [
  {
    id: 1,
    nama: "Ni Luh Suryaniti, S.Sos., M.Si.",
    jabatan: "Asisten Pemerintahan dan Kesejahteraan Rakyat",
    foto: "/asisten-1.png",
    href: "/organisasi/asisten-1",
    accentColor: "from-blue-600 to-blue-800",
    badgeColor: "bg-blue-600/15 text-blue-200 border-blue-500/30",
    dotColor: "bg-blue-400",
    bagian: [
      { nama: "Bagian Tata Pemerintahan", href: "/organisasi/bag-tatapem", Icon: Building2 },
      { nama: "Bagian Hukum", href: "/organisasi/bag-hukum", Icon: Scale },
      { nama: "Bagian Kesejahteraan Rakyat", href: "/organisasi/bag-kesra", Icon: Heart },
      { nama: "Bagian Protokol & Komunikasi Pimpinan", href: "/organisasi/bag-protokol", Icon: Megaphone },
    ],
  },
  {
    id: 2,
    nama: "Dr. Ir. I Made Agus Aryawan, S.T., M.T.",
    jabatan: "Asisten Perekonomian dan Pembangunan",
    foto: "/asisten-2.png",
    href: "/organisasi/asisten-2",
    accentColor: "from-amber-600 to-amber-800",
    badgeColor: "bg-amber-600/15 text-amber-200 border-amber-500/30",
    dotColor: "bg-amber-400",
    bagian: [
      { nama: "Bagian Perekonomian", href: "/organisasi/bag-perekonomian", Icon: TrendingUp },
      { nama: "Bagian Administrasi Pembangunan", href: "/organisasi/bag-admpem", Icon: HardHat },
      { nama: "Bagian Pengadaan Barang & Jasa", href: "/organisasi/bag-pbj", Icon: ShoppingCart },
      { nama: "Bagian Sumber Daya Alam", href: "/organisasi/bag-sda", Icon: Leaf },
    ],
  },
  {
    id: 3,
    nama: "Dr. I Wayan Wijana, S.Sos., M.Si.",
    jabatan: "Asisten Administrasi Umum",
    foto: "/asisten-3.png",
    href: "/organisasi/asisten-3",
    accentColor: "from-indigo-600 to-indigo-800",
    badgeColor: "bg-indigo-600/15 text-indigo-200 border-indigo-500/30",
    dotColor: "bg-indigo-400",
    bagian: [
      { nama: "Bagian Organisasi", href: "/organisasi/bag-organisasi", Icon: Network },
      { nama: "Bagian Umum", href: "/organisasi/bag-umum", Icon: FolderOpen },
      { nama: "Bagian Kerja Sama", href: "/organisasi/bag-kerjasama", Icon: Handshake },
      { nama: "Bagian Perencanaan & Keuangan", href: "/organisasi/bag-renkeu", Icon: Wallet },
    ],
  },
];

function AsitenCard({ data, index }: { data: typeof asisten[0]; index: number }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className="relative flex flex-col rounded-2xl overflow-hidden border border-white/12 bg-white/6 backdrop-blur-sm transition-all duration-300"
      onMouseLeave={() => setHovered(null)}
    >
      <div className="relative p-5 pb-4 border-b border-white/10">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl transition-all duration-300">
              <Image
                src={data.foto}
                alt={data.nama}
                width={80}
                height={80}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-primary-dark flex items-center justify-center bg-gradient-to-br ${data.accentColor}`}>
              <span className="text-white text-[10px] font-bold">{index + 1}</span>
            </div>
          </div>

          <div className="flex-1 min-w-0 pt-1">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border mb-2 ${data.badgeColor}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${data.dotColor}`} />
              Asisten {index + 1}
            </span>
            <h3 className="text-white font-bold text-sm leading-snug mb-1">
              {data.nama}
            </h3>
            <p className="text-white/45 text-xs leading-snug">{data.jabatan}</p>
          </div>
        </div>
      </div>

      <div className="p-4 flex-1">
        <p className="text-white/35 text-[10px] font-semibold uppercase tracking-widest mb-3">
          Bagian yang Dikoordinasikan
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {data.bagian.map((b, i) => {
            const Icon = b.Icon;
            const isHovered = hovered === i;
            return (
              <Link
                key={i}
                href={b.href}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-200 ${
                  isHovered
                    ? "bg-white/12 border-white/25 translate-x-0.5"
                    : "bg-white/4 border-white/8"
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isHovered ? "bg-accent/30 border border-accent/40" : "bg-white/8 border border-white/10"
                }`}>
                  <Icon className={`w-4 h-4 transition-colors duration-200 ${isHovered ? "text-accent" : "text-white/50"}`} />
                </div>
                <span className={`text-xs font-medium flex-1 leading-snug transition-colors duration-200 ${
                  isHovered ? "text-white" : "text-white/60"
                }`}>
                  {b.nama}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                  isHovered ? "text-accent opacity-100 translate-x-0" : "text-white/20 opacity-0 -translate-x-1"
                }`} />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="px-4 pb-4">
        <Link
          href={data.href}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-white/15 hover:border-accent/50 hover:bg-accent/10 text-white/60 hover:text-accent text-xs font-semibold transition-all duration-200"
        >
          Detail Asisten {index + 1}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default function OrganisasiSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/bg-organisasi-1.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/96 via-primary-dark/90 to-primary/85" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%23c9922a' fill-opacity='1'%3E%3Cpath d='M0 0h4v4H0V0zm8 0h4v4H8V0zm8 0h4v4h-4V0zm8 0h4v4h-4V0zm8 0h4v4h-4V0zm8 0h4v4h-4V0zm8 0h4v4h-4V0zm8 0h4v4h-4V0zm8 0h4v4h-4V0zm8 0h4v4h-4V0zM0 8h4v4H0V8zm80 0h-4v4h4V8zM0 16h4v4H0v-4zm80 0h-4v4h4v-4zM0 24h4v4H0v-4zm80 0h-4v4h4v-4zM0 32h4v4H0v-4zm80 0h-4v4h4v-4zM0 40h4v4H0v-4zm80 0h-4v4h4v-4zM0 48h4v4H0v-4zm80 0h-4v4h4v-4zM0 56h4v4H0v-4zm80 0h-4v4h4v-4zM0 64h4v4H0v-4zm80 0h-4v4h4v-4zM0 72h4v4H0v-4zm80 0h-4v4h4v-4z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-px w-8 bg-accent/60" />
              <span className="text-accent text-xs font-bold uppercase tracking-widest">Setda Badung</span>
              <div className="h-px w-8 bg-accent/60" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight">
              Struktur Organisasi
            </h2>
            <p className="text-white/45 text-sm mt-2 max-w-md">
              Dipimpin Sekretaris Daerah, dibantu 3 Asisten yang mengkoordinasikan 12 Bagian
            </p>
          </div>
          <Link
            href="/profil/struktur-organisasi"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-accent/30 hover:border-accent/60 hover:bg-accent/10 text-accent text-sm font-semibold transition-all duration-200"
          >
            Lihat Bagan Lengkap
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {asisten.map((a, i) => (
            <AsitenCard key={a.id} data={a} index={i} />
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          {asisten.map((_, i) => (
            <div key={i} className="flex items-center gap-2 text-white/30 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-accent/40" />
              <span>12 Bagian total</span>
            </div>
          )).slice(0, 1)}
          <div className="text-white/20 text-xs">•</div>
          <p className="text-white/30 text-xs">Data per Januari 2026</p>
        </div>
      </div>
    </section>
  );
}
