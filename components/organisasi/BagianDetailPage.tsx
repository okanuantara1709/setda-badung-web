"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight, FileText, ArrowLeft, BookOpen,
  ChevronDown, ChevronUp, Scale, Quote, Star,
  Landmark, TrendingUp, Settings, Users, Briefcase,
  FileSearch, Shield, Globe, Banknote, ClipboardList, Radio,
  type LucideIcon,
} from "lucide-react";

export type SubbagianData = {
  nama: string;
  tugasPokok: string[];
};

export type BagianData = {
  nama: string;
  namaSingkat: string;
  slug: string;
  kepala: string;
  foto?: string | null;
  asisten: { nomor: 1 | 2 | 3; nama: string; href: string };
  icon: string;
  deskripsi: string;
  tugasPokok: string[];
  fungsi: string[];
  subbagian: SubbagianData[];
  programUnggulan: { judul: string; deskripsi: string }[];
  dasarHukum: string[];
  prevBagian?: { label: string; href: string };
  nextBagian?: { label: string; href: string };
};

const ICON_MAP: Record<string, LucideIcon> = {
  Landmark, TrendingUp, Settings, Users, Briefcase,
  FileText, FileSearch, Shield, Globe, Banknote,
  ClipboardList, BookOpen, Scale, Star, Radio,
};

const ASISTEN_WARNA: Record<1 | 2 | 3, {
  header: string; badge: string; bg: string; text: string;
  border: string; card: string; dot: string; num: string;
  tag: string; avatarBg: string; navActive: string;
}> = {
  1: {
    header: "from-primary-dark via-primary to-primary-dark",
    badge: "bg-white/20 border-white/30 text-white",
    bg: "bg-primary-lighter",
    text: "text-primary",
    border: "border-primary/20",
    card: "border-l-primary",
    dot: "bg-primary",
    num: "bg-primary-lighter text-primary",
    tag: "bg-primary-lighter text-primary",
    avatarBg: "bg-primary-dark",
    navActive: "bg-primary-lighter text-primary border-primary/20",
  },
  2: {
    header: "from-primary-dark via-primary to-primary-dark",
    badge: "bg-white/20 border-white/30 text-white",
    bg: "bg-primary-lighter",
    text: "text-primary",
    border: "border-primary/20",
    card: "border-l-primary",
    dot: "bg-primary",
    num: "bg-primary-lighter text-primary",
    tag: "bg-primary-lighter text-primary",
    avatarBg: "bg-primary-dark",
    navActive: "bg-primary-lighter text-primary border-primary/20",
  },
  3: {
    header: "from-primary-dark via-primary to-primary-dark",
    badge: "bg-white/20 border-white/30 text-white",
    bg: "bg-primary-lighter",
    text: "text-primary",
    border: "border-primary/20",
    card: "border-l-primary",
    dot: "bg-primary",
    num: "bg-primary-lighter text-primary",
    tag: "bg-primary-lighter text-primary",
    avatarBg: "bg-primary-dark",
    navActive: "bg-primary-lighter text-primary border-primary/20",
  },
};

const ANCHOR_LINKS = [
  { id: "profil", label: "Profil" },
  { id: "tugas-pokok", label: "Tugas Pokok" },
  { id: "fungsi", label: "Fungsi" },
  { id: "subbagian", label: "Subbagian" },
  { id: "program", label: "Program" },
  { id: "dasar-hukum", label: "Dasar Hukum" },
];

function SubbagianAccordion({ sub, idx, warna }: { sub: SubbagianData; idx: number; warna: typeof ASISTEN_WARNA[1] }) {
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
          <p className="font-bold text-sm text-foreground leading-snug">{sub.nama}</p>
        </div>
        <div className={warna.text}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className={`px-5 pb-5 pt-1 border-t ${warna.border}`}>
          <p className={`text-[10px] font-semibold uppercase tracking-wider mb-3 ${warna.text}`}>Tugas Pokok</p>
          <ul className="space-y-2">
            {sub.tugasPokok.map((t, i) => (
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

export default function BagianDetailPage({ data }: { data: BagianData }) {
  const warna = ASISTEN_WARNA[data.asisten.nomor];
  const Icon = ICON_MAP[data.icon] ?? FileText;
  const [activeSection, setActiveSection] = useState<string>("profil");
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
            <Link href={data.asisten.href} className="hover:text-white/80 transition-colors text-white/50">
              Asisten {data.asisten.nomor}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/80">{data.namaSingkat}</span>
          </nav>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1">
              <span className={`inline-flex items-center gap-2 mb-3 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wider ${warna.badge}`}>
                <Icon className="w-3.5 h-3.5" />
                {data.asisten.nama}
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold leading-tight">{data.nama}</h1>
              <p className="mt-2 text-base text-white/80 font-medium">{data.kepala}</p>
            </div>

            <div className="flex-shrink-0 relative">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden ring-4 ring-white/20 shadow-xl">
                <div className={`w-full h-full ${warna.avatarBg} relative`}>
                  {data.foto ? (
                    <Image
                      src={data.foto}
                      alt={data.kepala}
                      fill
                      className="object-cover object-top"
                      sizes="144px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-4xl font-bold text-white/40">
                        {data.kepala.split(" ").filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join("")}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 h-0.5 w-16 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" />
        </div>
      </div>

      <div className="hidden md:block sticky top-16 z-30 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-2">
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
              {data.prevBagian && (
                <Link href={data.prevBagian.href} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-border">
                  <ArrowLeft className="w-3 h-3" />
                  Prev
                </Link>
              )}
              {data.nextBagian && (
                <Link href={data.nextBagian.href} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-border">
                  Next
                  <ChevronRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <div id="profil" className={`bg-white rounded-2xl border-l-4 ${warna.card} border border-border shadow-sm p-6`}>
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

            {data.subbagian.length > 0 && (
              <div id="subbagian">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className={`w-9 h-9 rounded-xl ${warna.bg} flex items-center justify-center`}>
                    <Users className={`w-5 h-5 ${warna.text}`} />
                  </div>
                  <h2 className="font-bold text-foreground text-lg">Subbagian</h2>
                </div>
                <div className="space-y-3">
                  {data.subbagian.map((sub, idx) => (
                    <SubbagianAccordion key={sub.nama} sub={sub} idx={idx} warna={warna} />
                  ))}
                </div>
              </div>
            )}

            {data.programUnggulan.length > 0 && (
              <div id="program">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className={`w-9 h-9 rounded-xl ${warna.bg} flex items-center justify-center`}>
                    <Star className={`w-5 h-5 ${warna.text}`} />
                  </div>
                  <h2 className="font-bold text-foreground text-lg">Program Unggulan</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.programUnggulan.map((prog, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow">
                      <div className={`w-8 h-8 rounded-lg ${warna.bg} flex items-center justify-center mb-3`}>
                        <span className={`text-sm font-bold ${warna.text}`}>{i + 1}</span>
                      </div>
                      <h3 className="font-bold text-sm text-foreground mb-1.5">{prog.judul}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{prog.deskripsi}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div id="dasar-hukum" className={`rounded-2xl border ${warna.border} ${warna.bg} p-6`}>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-white/60 flex items-center justify-center">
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
                href={data.asisten.href}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {data.asisten.nama}
              </Link>
              <div className="flex gap-3">
                {data.prevBagian && (
                  <Link href={data.prevBagian.href} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-white text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shadow-sm">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {data.prevBagian.label}
                  </Link>
                )}
                {data.nextBagian && (
                  <Link href={data.nextBagian.href} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-white text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shadow-sm">
                    {data.nextBagian.label}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-[108px] space-y-5">
              <div className={`rounded-2xl border-2 ${warna.border} bg-white shadow-sm overflow-hidden`}>
                <div className={`bg-gradient-to-br ${warna.header} p-5 text-center`}>
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden mx-auto ring-4 ring-white/20 mb-3">
                    <div className={`w-full h-full ${warna.avatarBg}`}>
                      {data.foto ? (
                        <Image src={data.foto} alt={data.kepala} fill className="object-cover object-top" sizes="80px" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-2xl font-bold text-white/40">
                            {data.kepala.split(" ").filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join("")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-white font-bold text-sm leading-snug">{data.kepala}</p>
                  <p className="text-white/60 text-xs mt-1">Kepala {data.namaSingkat}</p>
                </div>
                <div className="p-4 space-y-2">
                  <div className={`flex justify-between items-center p-3 rounded-xl ${warna.bg}`}>
                    <span className={`text-xs ${warna.text}`}>Subbagian</span>
                    <span className={`font-bold text-sm ${warna.text}`}>{data.subbagian.length}</span>
                  </div>
                  <div className={`flex justify-between items-center p-3 rounded-xl ${warna.bg}`}>
                    <span className={`text-xs ${warna.text}`}>Program Unggulan</span>
                    <span className={`font-bold text-sm ${warna.text}`}>{data.programUnggulan.length}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-border shadow-sm p-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Asisten Induk</p>
                <Link
                  href={data.asisten.href}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl border ${warna.border} ${warna.bg} transition-colors hover:opacity-80`}
                >
                  <div className={`w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0`}>
                    <span className={`text-xs font-bold ${warna.text}`}>{data.asisten.nomor}</span>
                  </div>
                  <div className="min-w-0">
                    <p className={`font-semibold text-xs ${warna.text} leading-snug`}>{data.asisten.nama}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Lihat detail asisten →</p>
                  </div>
                </Link>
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
