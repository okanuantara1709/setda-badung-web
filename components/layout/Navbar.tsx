"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, ChevronDown,
  Building2, Landmark, ShieldCheck, Briefcase, Settings,
  Newspaper, Megaphone, CalendarDays, Images,
  FileText, MessageSquare, HelpCircle,
  BarChart3, TrendingUp, ClipboardList,
  ArrowRight, Phone, Clock,
} from "lucide-react";

const organisasi = [
  {
    asisten: "Asisten Pemerintahan & Kesra",
    href: "/organisasi/asisten-1",
    icon: Landmark,
    warna: "text-blue-600 bg-blue-50",
    bagian: [
      { label: "Bagian Tata Pemerintahan", href: "/organisasi/bag-tatapem" },
      { label: "Bagian Hukum", href: "/organisasi/bag-hukum" },
      { label: "Bagian Kesejahteraan Rakyat", href: "/organisasi/bag-kesra" },
      { label: "Bagian Protokol & Komunikasi Pimpinan", href: "/organisasi/bag-protokol" },
    ],
  },
  {
    asisten: "Asisten Perekonomian & Pembangunan",
    href: "/organisasi/asisten-2",
    icon: TrendingUp,
    warna: "text-amber-600 bg-amber-50",
    bagian: [
      { label: "Bagian Perekonomian", href: "/organisasi/bag-perekonomian" },
      { label: "Bagian Administrasi Pembangunan", href: "/organisasi/bag-admpem" },
      { label: "Bagian Sumber Daya Alam", href: "/organisasi/bag-sda" },
      { label: "Bagian Pengadaan Barang & Jasa", href: "/organisasi/bag-pbj" },
    ],
  },
  {
    asisten: "Asisten Administrasi Umum",
    href: "/organisasi/asisten-3",
    icon: Settings,
    warna: "text-indigo-600 bg-indigo-50",
    bagian: [
      { label: "Bagian Organisasi", href: "/organisasi/bag-organisasi" },
      { label: "Bagian Kerja Sama", href: "/organisasi/bag-kerjasama" },
      { label: "Bagian Umum", href: "/organisasi/bag-umum" },
      { label: "Bagian Perencanaan & Keuangan", href: "/organisasi/bag-renkeu" },
    ],
  },
];

type DropdownConfig = {
  label: string;
  href?: string;
  icon?: React.ElementType;
  desc?: string;
};

type NavItem = {
  label: string;
  href?: string;
  type?: "mega-organisasi" | "grid" | "list";
  items?: DropdownConfig[];
};

const navItems: NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil",
    type: "list",
    items: [
      { label: "Tentang Setda", href: "/profil/tentang", icon: Building2, desc: "Sejarah, tugas, dan fungsi" },
      { label: "Visi & Misi", href: "/profil/visi-misi", icon: ShieldCheck, desc: "Arah pembangunan Badung" },
      { label: "Struktur Organisasi", href: "/profil/struktur-organisasi", icon: Landmark, desc: "Bagan susunan jabatan" },
    ],
  },
  { label: "Organisasi", type: "mega-organisasi" },
  {
    label: "Informasi",
    type: "grid",
    items: [
      { label: "Berita", href: "/informasi/berita", icon: Newspaper, desc: "Berita terkini" },
      { label: "Pengumuman", href: "/informasi/pengumuman", icon: Megaphone, desc: "Info resmi" },
      { label: "Agenda", href: "/informasi/agenda", icon: CalendarDays, desc: "Jadwal kegiatan" },
      { label: "Galeri", href: "/informasi/galeri", icon: Images, desc: "Foto dokumentasi" },
    ],
  },
  { label: "PPID", href: "/ppid" },
  {
    label: "Transparansi",
    type: "list",
    items: [
      { label: "Anggaran & Keuangan", href: "/transparansi/anggaran", icon: BarChart3, desc: "APBD, DPA, laporan keuangan" },
      { label: "Kinerja", href: "/transparansi/kinerja", icon: TrendingUp, desc: "LKjIP & perjanjian kinerja" },
      { label: "Perencanaan", href: "/transparansi/perencanaan", icon: ClipboardList, desc: "RPJMD, Renstra, RKPD" },
    ],
  },
  {
    label: "Layanan",
    type: "list",
    items: [
      { label: "Daftar Layanan", href: "/layanan", icon: FileText, desc: "Semua layanan publik" },
      { label: "Sidumas Badung", href: "https://sidumas.badungkab.go.id", icon: MessageSquare, desc: "Pengaduan online" },
      { label: "FAQ", href: "/layanan/faq", icon: HelpCircle, desc: "Pertanyaan umum" },
    ],
  },
  { label: "Kontak", href: "/kontak" },
];

function MegaOrganisasi({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 w-[800px] z-50 pt-3 transition-all duration-200 ${
        isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-border/60 overflow-hidden">
        <div className="px-5 pt-4 pb-3 bg-gradient-to-r from-primary-dark to-primary border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold text-white/60 uppercase tracking-widest">Struktur Organisasi</p>
            <p className="text-sm font-bold text-white mt-0.5">Sekretariat Daerah Kabupaten Badung</p>
          </div>
          <Link
            href="/profil/struktur-organisasi"
            className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-all"
          >
            Lihat Bagan Lengkap <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-3 divide-x divide-border/40 p-2">
          {organisasi.map((asis) => {
            const Icon = asis.icon;
            return (
              <div key={asis.asisten} className="px-3 py-3">
                <Link href={asis.href} className="flex items-start gap-2.5 mb-3 group">
                  <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${asis.warna}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {asis.asisten}
                  </p>
                </Link>
                <div className="space-y-0.5">
                  {asis.bagian.map((bag) => (
                    <Link
                      key={bag.label}
                      href={bag.href}
                      className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-primary hover:bg-primary-lighter transition-colors group"
                    >
                      <div className="w-1 h-1 rounded-full bg-border group-hover:bg-accent shrink-0 transition-colors" />
                      {bag.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DropdownList({ items, isOpen }: { items: DropdownConfig[]; isOpen: boolean }) {
  return (
    <div
      className={`absolute top-full left-0 w-64 z-50 pt-3 transition-all duration-200 ${
        isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-border/60 overflow-hidden p-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href ?? "#"}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-primary-lighter group transition-colors"
            >
              {Icon && (
                <div className="shrink-0 w-8 h-8 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{item.label}</p>
                {item.desc && <p className="text-xs text-muted-foreground/70 truncate">{item.desc}</p>}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function DropdownGrid({ items, isOpen }: { items: DropdownConfig[]; isOpen: boolean }) {
  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 w-72 z-50 pt-3 transition-all duration-200 ${
        isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-border/60 p-2">
        <div className="grid grid-cols-2 gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href ?? "#"}
                className="flex flex-col items-start gap-1.5 p-3 rounded-xl hover:bg-primary-lighter group transition-colors"
              >
                {Icon && (
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{item.label}</p>
                  {item.desc && <p className="text-xs text-muted-foreground/70">{item.desc}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function NavItemDesktop({ item, scrolled }: { item: NavItem; scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isActive = item.href
    ? pathname === item.href
    : item.items?.some((i) => i.href && pathname.startsWith(i.href)) ||
      (item.type === "mega-organisasi" && pathname.startsWith("/organisasi"));

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const textCls = scrolled
    ? `text-foreground/75 hover:text-primary hover:bg-primary-lighter ${isActive ? "!text-primary !bg-primary-lighter font-semibold" : ""}`
    : `text-white/90 hover:text-white hover:bg-white/10 ${isActive ? "!text-white !bg-white/15 font-semibold" : ""}`;

  if (!item.type && item.href) {
    return (
      <Link
        href={item.href}
        className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${textCls}`}
      >
        {item.label}
        {isActive && (
          <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-accent" />
        )}
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${textCls}`}
      >
        {item.label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {item.type === "mega-organisasi" && <MegaOrganisasi isOpen={open} />}
      {item.type === "list" && item.items && <DropdownList items={item.items} isOpen={open} />}
      {item.type === "grid" && item.items && <DropdownGrid items={item.items} isOpen={open} />}
    </div>
  );
}

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [openAsisten, setOpenAsisten] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) {
      setOpenItem(null);
      setOpenAsisten(null);
    }
  }, [isOpen]);

  return (
    <div
      className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <div className="bg-white border-t border-border shadow-xl overflow-y-auto max-h-[85vh] py-2">
        {navItems.map((item) => {
          if (!item.type && item.href) {
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`flex items-center px-5 py-3 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "text-primary bg-primary-lighter"
                    : "text-foreground/80 hover:text-primary hover:bg-primary-lighter"
                }`}
              >
                {item.label}
              </Link>
            );
          }

          if (item.type === "mega-organisasi") {
            return (
              <div key={item.label}>
                <button
                  onClick={() => setOpenItem(openItem === item.label ? null : item.label)}
                  className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary-lighter transition-colors"
                >
                  {item.label}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openItem === item.label ? "rotate-180" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-200 bg-muted/50 ${openItem === item.label ? "max-h-[600px]" : "max-h-0"}`}>
                  {organisasi.map((asis) => {
                    const Icon = asis.icon;
                    return (
                      <div key={asis.asisten}>
                        <button
                          onClick={() => setOpenAsisten(openAsisten === asis.asisten ? null : asis.asisten)}
                          className="w-full flex items-center justify-between gap-3 px-6 py-2.5 text-sm text-foreground/70 hover:text-primary hover:bg-primary-lighter transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span className="text-left font-medium">{asis.asisten}</span>
                          </div>
                          <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${openAsisten === asis.asisten ? "rotate-180" : ""}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-200 ${openAsisten === asis.asisten ? "max-h-60" : "max-h-0"}`}>
                          <Link
                            href={asis.href}
                            onClick={onClose}
                            className="block px-10 py-2 text-xs text-primary font-semibold hover:bg-primary-lighter transition-colors"
                          >
                            → Halaman {asis.asisten.split(" ").slice(0, 2).join(" ")}
                          </Link>
                          {asis.bagian.map((bag) => (
                            <Link
                              key={bag.label}
                              href={bag.href}
                              onClick={onClose}
                              className="block px-10 py-2 text-xs text-foreground/50 hover:text-primary hover:bg-primary-lighter transition-colors"
                            >
                              {bag.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          }

          if ((item.type === "list" || item.type === "grid") && item.items) {
            return (
              <div key={item.label}>
                <button
                  onClick={() => setOpenItem(openItem === item.label ? null : item.label)}
                  className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary-lighter transition-colors"
                >
                  {item.label}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openItem === item.label ? "rotate-180" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-200 bg-muted/50 ${openItem === item.label ? "max-h-96" : "max-h-0"}`}>
                  {item.items.map((sub) => {
                    const Icon = sub.icon;
                    return (
                      <Link
                        key={sub.label}
                        href={sub.href ?? "#"}
                        onClick={onClose}
                        className="flex items-center gap-3 px-6 py-2.5 text-sm text-foreground/60 hover:text-primary hover:bg-primary-lighter transition-colors"
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />}
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <div
        className={`overflow-hidden transition-all duration-300 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="bg-primary-dark/95 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-9">
              <div className="flex items-center gap-1.5 text-white/55 text-[11px]">
                <Clock className="w-3 h-3 text-accent/70" />
                <span>Senin – Jumat, 08.00 – 16.00 WITA</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/55 text-[11px]">
                <Phone className="w-3 h-3 text-accent/70" />
                <span>(0361) 419888</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/97 backdrop-blur-md shadow-lg border-b border-border"
            : "bg-primary"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  scrolled ? "bg-primary-lighter ring-1 ring-primary/20" : "bg-white/15 ring-1 ring-white/20"
                }`}
              >
                <Image
                  src="/logo-badung.png"
                  alt="Logo Kabupaten Badung"
                  width={32}
                  height={32}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <p className={`text-[11px] leading-tight transition-colors duration-300 ${scrolled ? "text-muted-foreground" : "text-white/60"}`}>
                  Pemerintah Kabupaten Badung
                </p>
                <p className={`text-sm font-bold leading-tight tracking-tight transition-colors duration-300 ${scrolled ? "text-primary-dark" : "text-white"}`}>
                  Sekretariat Daerah
                </p>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-0.5">
              {navItems.map((item) => (
                <NavItemDesktop key={item.label} item={item} scrolled={scrolled} />
              ))}
            </div>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-foreground/70 hover:text-primary hover:bg-primary-lighter"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      </nav>

      <div
        className={`h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent transition-opacity duration-300 ${
          scrolled ? "opacity-0" : "opacity-50"
        }`}
      />
    </header>
  );
}
