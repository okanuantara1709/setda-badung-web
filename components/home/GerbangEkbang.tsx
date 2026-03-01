"use client";

import Image from "next/image";
import Link from "next/link";
import { TrendingUp, BarChart3, Leaf, ShieldCheck, ArrowRight } from "lucide-react";

const pilar = [
  {
    Icon: TrendingUp,
    judul: "Ekonomi Berdaya",
    deskripsi: "Penguatan BUMD, fasilitasi investasi, dan pengembangan perdagangan daerah.",
  },
  {
    Icon: BarChart3,
    judul: "Pembangunan Terukur",
    deskripsi: "Monitoring realisasi pembangunan dan transparansi anggaran secara real-time.",
  },
  {
    Icon: Leaf,
    judul: "SDA Berkelanjutan",
    deskripsi: "Ketahanan pangan, lingkungan hijau, dan pengembangan energi terbarukan.",
  },
  {
    Icon: ShieldCheck,
    judul: "Pengadaan Transparan",
    deskripsi: "LPSE, e-Procurement, dan akuntabilitas pengadaan barang dan jasa.",
  },
];

export default function GerbangEkbang() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-ekbang-bg via-ekbang-darker to-ekbang-bg">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 80' fill='none'%3E%3Cpath d='M0 40 Q25 10 50 40 Q75 70 100 40 Q125 10 150 40 Q175 70 200 40 Q225 10 250 40 Q275 70 300 40 Q325 10 350 40 Q375 70 400 40' stroke='%23fbbf24' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "400px 80px",
        }}
      />

      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, var(--ekbang) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none" style={{ background: "radial-gradient(circle, var(--ekbang-light) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo-ekbang-icon.png"
                alt="Logo GERBANG EKBANG"
                width={52}
                height={52}
                className="w-13 h-13 object-contain drop-shadow-lg"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-ekbang/20 text-ekbang-light border border-ekbang/30">
                Inovasi Asisten 2
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight">
              GERBANG <span className="text-ekbang-light">EKBANG</span>
            </h2>
            <p className="text-ekbang-light/90 text-base font-medium mt-1 mb-3">
              Gerakan Pembangunan Ekonomi Bangkit
            </p>
            <p className="text-white/50 text-sm max-w-xl leading-relaxed">
              Program inovasi Asisten Perekonomian dan Pembangunan Setda Kabupaten Badung untuk mendorong pertumbuhan ekonomi, transparansi pembangunan, dan pengelolaan sumber daya alam berkelanjutan.
            </p>
          </div>

          <Link
            href="/gerbang-ekbang"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-ekbang-light/30 hover:border-ekbang-light/60 hover:bg-ekbang-light/10 text-ekbang-light text-sm font-semibold transition-all duration-200"
          >
            Selengkapnya
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pilar.map(({ Icon, judul, deskripsi }, i) => (
            <div
              key={i}
              className="group relative flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 hover:bg-white/10 hover:border-ekbang/40 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-ekbang/15 border border-ekbang/25 flex items-center justify-center group-hover:bg-ekbang/25 transition-all duration-300">
                <Icon className="w-5 h-5 text-ekbang-light" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-1.5">{judul}</h3>
                <p className="text-white/45 text-xs leading-relaxed">{deskripsi}</p>
              </div>
              <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-ekbang/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center">
          <Link
            href="/gerbang-ekbang"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-ekbang hover:bg-ekbang-light text-ekbang-bg text-sm font-bold transition-all duration-200 shadow-lg shadow-ekbang/25 hover:shadow-ekbang/40"
          >
            Jelajahi Program Gerbang Ekbang
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
