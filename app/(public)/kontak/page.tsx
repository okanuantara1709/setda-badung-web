"use client";

import KontakClient from "@/components/kontak/KontakClient";
import Link from "next/link";
import {
  MapPin, Phone, Mail, Clock, Printer, MessageSquare,
  Instagram, Facebook, Youtube, ExternalLink, Navigation,
  PhoneCall, AlertCircle, Send,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { useMemo } from "react";


const INFO = [
  {
    icon: MapPin,
    label: "Alamat",
    value: "Pusat Pemerintahan Mangupraja Mandala\nJl. Raya Sempidi, Mengwi\nBadung, Bali 80351",
    href: "https://maps.google.com/?q=Pusat+Pemerintahan+Mangupraja+Mandala",
    hrefLabel: "Buka Peta",
    colorClass: "bg-primary/10 text-primary",
  },
  {
    icon: Phone,
    label: "Telepon",
    value: "(0361) 419888",
    href: "tel:+62361419888",
    hrefLabel: "Hubungi",
    colorClass: "bg-green-50 text-green-600",
  },
  {
    icon: Printer,
    label: "Faksimile",
    value: "(0361) 419886",
    colorClass: "bg-slate-50 text-slate-500",
  },
  {
    icon: Mail,
    label: "Email",
    value: "setda@badungkab.go.id",
    href: "mailto:setda@badungkab.go.id",
    hrefLabel: "Kirim Email",
    colorClass: "bg-blue-50 text-blue-600",
  },
];

const JAM_OPERASIONAL = [
  { hari: "Senin – Kamis", jam: "08.00 – 16.00 WITA", tutup: false, dayRange: [1, 4] },
  { hari: "Jumat", jam: "08.00 – 16.30 WITA", tutup: false, dayRange: [5, 5] },
  { hari: "Sabtu – Minggu", jam: "Tutup", tutup: true, dayRange: [6, 0] },
];

const SOSMED = [
  {
    icon: Instagram,
    label: "Instagram",
    handle: "@setda.badung",
    href: "#",
    bgClass: "bg-gradient-to-br from-purple-500 to-pink-500",
  },
  {
    icon: Facebook,
    label: "Facebook",
    handle: "Setda Badung",
    href: "#",
    bgClass: "bg-blue-600",
  },
  {
    icon: Youtube,
    label: "YouTube",
    handle: "Setda Kab. Badung",
    href: "#",
    bgClass: "bg-red-600",
  },
];

function JamBadge() {
  const status = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    if (day === 0 || day === 6) return { buka: false, label: "Tutup hari ini" };
    if (day === 5) {
      if (hour >= 8 && hour < 16.5) return { buka: true, label: "Buka sekarang" };
      return { buka: false, label: "Sudah tutup" };
    }
    if (hour >= 8 && hour < 16) return { buka: true, label: "Buka sekarang" };
    if (hour < 8) return { buka: false, label: "Belum buka" };
    return { buka: false, label: "Sudah tutup" };
  }, []);

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
      status.buka ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-500 border border-red-100"
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status.buka ? "bg-green-500 animate-pulse" : "bg-red-400"}`} />
      {status.label}
    </span>
  );
}

export default function KontakPage() {
  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Kontak" },
        ]}
        title="Hubungi Kami"
        subtitle="Sekretariat Daerah Kabupaten Badung siap melayani Anda dengan sepenuh hati"
        icon={MessageSquare}
        badge="Layanan Informasi"
      />

      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <PhoneCall className="w-3.5 h-3.5 text-primary" />
              <a href="tel:+62361419888" className="hover:text-primary transition-colors font-medium">(0361) 419888</a>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-primary" />
              <a href="mailto:setda@badungkab.go.id" className="hover:text-primary transition-colors font-medium">setda@badungkab.go.id</a>
            </span>
            <span className="flex items-center gap-2">
              <Navigation className="w-3.5 h-3.5 text-primary" />
              <span>Jl. Raya Sempidi, Mengwi, Badung</span>
            </span>
            <span className="ml-auto">
              <JamBadge />
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl overflow-hidden border border-border shadow-sm">
              <div className="px-5 py-3 border-b border-border bg-gradient-to-r from-primary/5 to-transparent flex items-center gap-2">
                <div className="w-6 h-6 bg-primary/10 rounded-md flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground">Lokasi Kami</span>
                <span className="text-xs text-muted-foreground">— Pusat Pemerintahan Mangupraja Mandala</span>
                <a
                  href="https://maps.google.com/?q=Pusat+Pemerintahan+Mangupraja+Mandala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto flex items-center gap-1.5 text-xs font-medium text-primary hover:underline bg-primary/10 px-2.5 py-1 rounded-full"
                >
                  <ExternalLink className="w-3 h-3" />
                  Google Maps
                </a>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.8!2d115.168!3d-8.5589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd240a5a4a60a25%3A0x5030bfbca832ead0!2sPusat%20Pemerintahan%20Mangupraja%20Mandala!5e0!3m2!1sen!2sid!4v1"
                width="100%"
                height="340"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Setda Badung"
              />
            </div>

            <KontakClient />
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground">Informasi Kontak</h3>
              </div>
              <div className="space-y-4">
                {INFO.map((item) => (
                  <div key={item.label} className="flex gap-3 group">
                    <div className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${item.colorClass}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                      <p className="text-sm text-foreground whitespace-pre-line font-medium leading-snug">{item.value}</p>
                      {item.href && (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1 mt-1.5 text-xs text-primary hover:underline font-semibold"
                        >
                          {item.hrefLabel}
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground">Jam Operasional</h3>
                </div>
                <JamBadge />
              </div>
              <div className="space-y-2.5">
                {JAM_OPERASIONAL.map((item) => (
                  <div key={item.hari} className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{item.hari}</span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                      item.tutup
                        ? "bg-red-50 text-red-500 border-red-100"
                        : "bg-green-50 text-green-600 border-green-100"
                    }`}>
                      {item.jam}
                    </span>
                  </div>
                ))}
              </div>
              <p className="flex items-start gap-1.5 text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
                Jam operasional dapat berubah pada hari libur nasional dan hari besar keagamaan.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
              <h3 className="font-bold text-foreground mb-4">Ikuti Kami</h3>
              <div className="space-y-3">
                {SOSMED.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${s.bgClass} text-white`}>
                      <s.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">{s.label}</p>
                      <p className="text-xs text-muted-foreground truncate">{s.handle}</p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-primary via-primary to-primary-dark rounded-2xl p-6 text-white overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
              <div className="relative">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-1.5">Pengaduan & Aspirasi</h3>
                <p className="text-white/75 text-sm mb-5 leading-relaxed">
                  Sampaikan pengaduan atau aspirasi Anda melalui Sidumas Badung. Kami akan merespons dalam 2×24 jam kerja.
                </p>
                <div className="space-y-2.5">
                  <a
                    href="https://sidumas.badungkab.go.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-rose-600/25"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Sidumas Badung
                  </a>
                  <Link
                    href="/ppid"
                    className="flex items-center justify-center gap-2 bg-white/15 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-white/25 transition-colors border border-white/20"
                  >
                    Informasi Publik (PPID)
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
