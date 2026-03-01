"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Users, ChevronRight, FileText, Building2, ArrowLeft, BookOpen,
  ChevronDown, ChevronUp, Scale, Quote, Landmark, TrendingUp, Settings,
  type LucideIcon
} from "lucide-react";
import { useEffect, useRef } from "react";

export type Bagian = {
  nama: string;
  kepala: string;
  tugasPokok: string[];
};

export type OpdKoordinasi = {
  nama: string;
  singkatan?: string;
};

const ICON_MAP: Record<string, LucideIcon> = {
  Landmark,
  TrendingUp,
  Settings,
};

export type AsistenData = {
  nomor: 1 | 2 | 3;
  nama: string;
  namaSingkat: string;
  pejabat: string;
  warna?: string;
  icon: string;
  deskripsi: string;
  tugasPokok: string[];
  fungsi: string[];
  bagian: Bagian[];
  opdKoordinasi: OpdKoordinasi[];
  dasarHukum: string[];
  prevAsisten?: { label: string; href: string };
  nextAsisten?: { label: string; href: string };
  programPrioritas?: { judul: string; deskripsi: string }[];
  profilPejabat?: { periode?: string };
};

const warnaConfig = {
  primary: {
    header: "from-primary-dark via-primary to-primary-dark",
    badge: "bg-white/20 border-white/30 text-white",
    icon: "bg-white/20 border-white/30 text-white",
    accent: "text-white/80",
    ring: "ring-primary/20",
    bg: "bg-primary-lighter",
    text: "text-primary",
    border: "border-primary/20",
    card: "border-l-primary",
    dot: "bg-primary",
    num: "bg-primary-lighter text-primary",
    tag: "bg-primary-lighter text-primary",
    solid: "bg-primary",
    avatarBg: "bg-primary-dark",
    navActive: "bg-primary-lighter text-primary border-primary/20",
  },
};

const FOTO_MAP: Record<1 | 2 | 3, string> = {
  1: "/asisten-1.png",
  2: "/asisten-2.png",
  3: "/asisten-3.png",
};

const ASISTEN_LINKS = [
  { nomor: 1 as const, label: "Asisten 1", sublabel: "Pemerintahan & Kesra", href: "/organisasi/asisten-1" },
  { nomor: 2 as const, label: "Asisten 2", sublabel: "Perekonomian & Pembangunan", href: "/organisasi/asisten-2" },
  { nomor: 3 as const, label: "Asisten 3", sublabel: "Administrasi Umum", href: "/organisasi/asisten-3" },
];

const ANCHOR_LINKS = [
  { id: "deskripsi", label: "Tentang" },
  { id: "tugas-pokok", label: "Tugas Pokok" },
  { id: "fungsi", label: "Fungsi" },
  { id: "bagian", label: "Bagian" },
  { id: "opd", label: "Perangkat Daerah" },
  { id: "dasar-hukum", label: "Dasar Hukum" },
];

function BagianAccordion({ bag, idx, warna }: { bag: Bagian; idx: number; warna: typeof warnaConfig["primary"] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl border border-border bg-white overflow-hidden border-l-4 ${warna.card} shadow-sm`}>
      <button
        className="w-full flex items-center gap-3 p-5 text-left hover:bg-muted/40 transition-colors"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${warna.num}`}>
          {idx + 1}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm text-foreground leading-snug">{bag.nama}</p>
          <p className={`text-xs mt-0.5 ${warna.text}`}>{bag.kepala}</p>
        </div>
        <div className={warna.text}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className={`px-5 pb-5 pt-1 border-t ${warna.border}`}>
          <p className={`text-[10px] font-semibold uppercase tracking-wider mb-3 ${warna.text}`}>Tugas Utama</p>
          <ul className="space-y-2">
            {bag.tugasPokok.map((t, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2 ${warna.dot}`} />
                <span className="text-xs text-muted-foreground leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function AsistenDetailPage({ data }: { data: AsistenData }) {
  const warna = warnaConfig.primary;
  const Icon = ICON_MAP[data.icon] ?? Landmark;
  const foto = FOTO_MAP[data.nomor];
  const [activeSection, setActiveSection] = useState<string>("deskripsi");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sectionIds = ANCHOR_LINKS.map((l) => l.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActiveSection(topmost.target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observerRef.current!.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-muted">
      <div className={`relative bg-gradient-to-br ${warna.header} text-white py-12 overflow-hidden`}>
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 80' fill='none'%3E%3Cpath d='M0 40 Q25 10 50 40 Q75 70 100 40 Q125 10 150 40 Q175 70 200 40 Q225 10 250 40 Q275 70 300 40 Q325 10 350 40 Q375 70 400 40' stroke='%23d4a23e' stroke-width='2' fill='none'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat-x",
            backgroundSize: "400px 80px",
            backgroundPosition: "bottom",
          }}
        />
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #d4a23e 0%, transparent 70%)" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-white/50 text-sm mb-6 flex-wrap">
            <Link href="/" className="hover:text-white/80 transition-colors">Beranda</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/50">Organisasi</span>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/80">{data.namaSingkat}</span>
          </nav>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1">
              <span className={`inline-flex items-center gap-2 mb-3 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wider ${warna.badge}`}>
                <Icon className="w-3.5 h-3.5" />
                Asisten {data.nomor} Sekretaris Daerah
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold leading-tight">{data.nama}</h1>
              <p className={`mt-2 text-base ${warna.accent} font-medium`}>{data.pejabat}</p>
              {data.profilPejabat?.periode && (
                <p className="mt-1 text-sm text-white/50">Periode: {data.profilPejabat.periode}</p>
              )}
              <div className="mt-5 flex gap-3 flex-wrap">
                <div className="px-3 py-1.5 rounded-lg bg-white/10 text-xs text-white/70">
                  <span className="font-bold text-white">{data.bagian.length}</span> Bagian
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-white/10 text-xs text-white/70">
                  <span className="font-bold text-white">{data.opdKoordinasi.length}</span> Perangkat Daerah
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 relative">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden ring-4 ring-white/20 shadow-xl">
                <div className={`w-full h-full ${warna.avatarBg} relative`}>
                  <Image
                    src={foto}
                    alt={data.pejabat}
                    fill
                    className="object-cover object-top"
                    sizes="160px"
                    onError={() => {}}
                  />
                </div>
              </div>
              <div className={`absolute -bottom-2 -right-2 w-10 h-10 rounded-xl ${warna.solid} flex items-center justify-center shadow-lg`}>
                <span className="text-white font-extrabold text-base">{data.nomor}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 h-0.5 w-16 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" />
        </div>
      </div>

      <div className="hidden md:block sticky top-16 z-30 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-hide">
            {ANCHOR_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? "bg-primary-lighter text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="ml-auto flex-shrink-0 flex gap-2 pl-4 border-l border-border">
              {data.prevAsisten && (
                <Link href={data.prevAsisten.href} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-border">
                  <ArrowLeft className="w-3 h-3" />
                  Prev
                </Link>
              )}
              {data.nextAsisten && (
                <Link href={data.nextAsisten.href} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-border">
                  Next
                  <ChevronRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <div id="deskripsi" className={`bg-white rounded-2xl border-l-4 ${warna.card} border border-border shadow-sm p-6`}>
              <div className="flex items-start gap-3">
                <Quote className={`w-8 h-8 flex-shrink-0 opacity-30 ${warna.text}`} />
                <p className="text-muted-foreground leading-relaxed">{data.deskripsi}</p>
              </div>
            </div>

            <div id="tugas-pokok" className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className={`w-9 h-9 rounded-xl ${warna.bg} flex items-center justify-center`}>
                  <FileText className={`w-5 h-5 ${warna.text}`} />
                </div>
                <h2 className="font-bold text-foreground text-lg">Tugas Pokok</h2>
              </div>
              <ol className="space-y-3.5">
                {data.tugasPokok.map((tugas, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold mt-0.5 ${warna.num}`}>
                      {i + 1}
                    </span>
                    <span className="text-sm text-muted-foreground leading-relaxed">{tugas}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div id="fungsi" className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className={`w-9 h-9 rounded-xl ${warna.bg} flex items-center justify-center`}>
                  <BookOpen className={`w-5 h-5 ${warna.text}`} />
                </div>
                <h2 className="font-bold text-foreground text-lg">Fungsi</h2>
              </div>
              <ul className="space-y-3">
                {data.fungsi.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${warna.dot}`} />
                    <span className="text-sm text-muted-foreground leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="bagian">
              <div className="flex items-center gap-2.5 mb-5">
                <div className={`w-9 h-9 rounded-xl ${warna.bg} flex items-center justify-center`}>
                  <Users className={`w-5 h-5 ${warna.text}`} />
                </div>
                <h2 className="font-bold text-foreground text-lg">Bagian di Bawah Koordinasi</h2>
              </div>
              <div className="space-y-3">
                {data.bagian.map((bag, idx) => (
                  <BagianAccordion key={bag.nama} bag={bag} idx={idx} warna={warna} />
                ))}
              </div>
            </div>

            <div id="opd" className="bg-white rounded-2xl border border-border shadow-sm p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className={`w-9 h-9 rounded-xl ${warna.bg} flex items-center justify-center`}>
                  <Building2 className={`w-5 h-5 ${warna.text}`} />
                </div>
                <h2 className="font-bold text-foreground text-lg">Perangkat Daerah yang Dikoordinasikan</h2>
                <span className={`ml-auto text-xs font-semibold px-2.5 py-1 rounded-full ${warna.tag}`}>
                  {data.opdKoordinasi.length} Perangkat Daerah
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {data.opdKoordinasi.map((opd) => (
                  <div key={opd.nama} className={`rounded-xl border ${warna.border} ${warna.bg} p-3 flex flex-col gap-1`}>
                    {opd.singkatan && (
                      <span className={`text-base font-extrabold ${warna.text}`}>{opd.singkatan}</span>
                    )}
                    <span className="text-xs text-muted-foreground leading-snug">{opd.nama}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="dasar-hukum" className={`rounded-2xl border ${warna.border} ${warna.bg} p-6`}>
              <div className="flex items-center gap-2.5 mb-5">
                <div className={`w-9 h-9 rounded-xl bg-white/60 flex items-center justify-center`}>
                  <Scale className={`w-5 h-5 ${warna.text}`} />
                </div>
                <h2 className={`font-bold text-lg ${warna.text}`}>Dasar Hukum</h2>
              </div>
              <div className="relative">
                <div className={`absolute left-2 top-1 bottom-1 w-px ${warna.dot} opacity-30`} />
                <ul className="space-y-3">
                  {data.dasarHukum.map((hukum, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className={`flex-shrink-0 w-4 h-4 rounded-full ${warna.dot} mt-0.5 ring-2 ring-white`} />
                      <span className={`text-sm leading-relaxed ${warna.text} opacity-80`}>{hukum}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <Link
                href="/profil/struktur-organisasi"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Bagan Struktur
              </Link>
              <div className="flex gap-3">
                {data.prevAsisten && (
                  <Link href={data.prevAsisten.href} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-white text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shadow-sm">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {data.prevAsisten.label}
                  </Link>
                )}
                {data.nextAsisten && (
                  <Link href={data.nextAsisten.href} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-white text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shadow-sm">
                    {data.nextAsisten.label}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="hidden lg:block space-y-5">
            <div className="sticky top-16 space-y-5">
              <div className={`rounded-2xl border-2 ${warna.border} bg-white shadow-sm overflow-hidden`}>
                <div className={`bg-gradient-to-br ${warna.header} p-6 text-center`}>
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden mx-auto ring-4 ring-white/20 mb-3">
                    <div className={`w-full h-full ${warna.avatarBg}`}>
                      <Image
                        src={foto}
                        alt={data.pejabat}
                        fill
                        className="object-cover object-top"
                        sizes="96px"
                        onError={() => {}}
                      />
                    </div>
                  </div>
                  <span className={`inline-block px-2.5 py-1 rounded-full border text-[10px] font-semibold tracking-wider mb-2 ${warna.badge}`}>
                    Asisten {data.nomor}
                  </span>
                  <p className="text-white font-bold text-sm leading-snug">{data.pejabat}</p>
                  <p className={`text-xs mt-1 ${warna.accent} leading-snug`}>{data.namaSingkat}</p>
                </div>
                <div className="p-4 space-y-3">
                  <div className={`flex justify-between items-center p-3 rounded-xl ${warna.bg}`}>
                    <span className={`text-xs ${warna.text}`}>Bagian</span>
                    <span className={`font-bold text-sm ${warna.text}`}>{data.bagian.length}</span>
                  </div>
                  <div className={`flex justify-between items-center p-3 rounded-xl ${warna.bg}`}>
                    <span className={`text-xs ${warna.text}`}>Perangkat Daerah Koordinasi</span>
                    <span className={`font-bold text-sm ${warna.text}`}>{data.opdKoordinasi.length}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-border shadow-sm p-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Navigasi Asisten</p>
                <div className="space-y-2">
                  {ASISTEN_LINKS.map((link) => (
                    <Link
                      key={link.nomor}
                      href={link.href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border text-sm transition-colors ${
                        link.nomor === data.nomor
                          ? `${warna.navActive} border font-semibold`
                          : "text-muted-foreground hover:text-foreground hover:bg-muted border-transparent"
                      }`}
                    >
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        link.nomor === data.nomor ? warna.num : "bg-muted text-muted-foreground"
                      }`}>
                        {link.nomor}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-xs leading-tight">{link.label}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{link.sublabel}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-border shadow-sm p-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Menu Cepat</p>
                <div className="space-y-1">
                  {ANCHOR_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-colors ${
                        activeSection === link.id
                          ? "bg-primary-lighter text-primary font-semibold"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${activeSection === link.id ? warna.dot : "bg-border"}`} />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
