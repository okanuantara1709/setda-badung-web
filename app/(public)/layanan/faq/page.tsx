"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";


const faqs = [
  {
    kategori: "Umum",
    items: [
      { q: "Apa itu Sekretariat Daerah Kabupaten Badung?", a: "Sekretariat Daerah (Setda) Kabupaten Badung adalah unsur staf Pemerintah Kabupaten Badung yang bertugas membantu Bupati dalam penyusunan kebijakan dan pengoordinasian administratif terhadap pelaksanaan tugas perangkat daerah serta pelayanan administratif." },
      { q: "Di mana lokasi kantor Setda Badung?", a: "Kantor Sekretariat Daerah Kabupaten Badung berlokasi di Pusat Pemerintahan Mangupraja Mandala, Jl. Raya Sempidi, Mangupura, Mengwi, Badung, Bali 80351." },
      { q: "Bagaimana jam operasional pelayanan?", a: "Jam operasional: Senin–Kamis pukul 07.30–15.30 WITA, Jumat pukul 07.30–13.00 WITA. Hari Sabtu, Minggu, dan hari libur nasional tidak melayani." },
    ],
  },
  {
    kategori: "Layanan & Pengaduan",
    items: [
      { q: "Bagaimana cara menyampaikan pengaduan?", a: "Pengaduan dapat disampaikan melalui: (1) Form online di halaman Pengaduan website ini, (2) Portal SP4N-LAPOR di www.lapor.go.id, (3) Email ke humas.setda@badungkab.go.id, atau (4) Datang langsung ke kantor Setda." },
      { q: "Berapa lama pengaduan akan ditindaklanjuti?", a: "Pengaduan yang masuk akan diproses dalam 3×24 jam kerja. Pengaduan yang memerlukan koordinasi lebih lanjut dapat membutuhkan waktu hingga 14 hari kerja." },
      { q: "Apakah pengaduan dapat dilakukan secara anonim?", a: "Ya, Anda dapat menyampaikan pengaduan secara anonim. Namun, pengaduan dengan identitas jelas akan lebih mudah ditindaklanjuti dan Anda dapat menerima notifikasi hasil." },
    ],
  },
  {
    kategori: "Keterbukaan Informasi",
    items: [
      { q: "Bagaimana cara mengajukan permohonan informasi publik?", a: "Permohonan informasi publik dapat diajukan melalui halaman PPID di website ini, atau datang langsung ke Desk PPID Setda Badung dengan membawa identitas diri (KTP/SIM)." },
      { q: "Berapa lama proses permohonan informasi?", a: "Permohonan informasi publik diproses paling lama 10 hari kerja sejak diterima, dan dapat diperpanjang 7 hari kerja dengan pemberitahuan tertulis." },
      { q: "Apakah semua informasi dapat diakses publik?", a: "Tidak semua informasi dapat diakses. Informasi yang dikecualikan antara lain: informasi yang membahayakan pertahanan/keamanan negara, informasi yang berkaitan dengan kepentingan perlindungan hak atas kekayaan intelektual, dan informasi yang mengganggu proses penegakan hukum." },
    ],
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left bg-white hover:bg-muted transition-colors"
      >
        <span className="font-medium text-foreground text-sm">{q}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="px-5 py-4 bg-muted border-t border-border">
          <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-muted">
      <div className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <Link href="/layanan" className="hover:text-white transition-colors">Layanan</Link>
            <span>/</span>
            <span>FAQ</span>
          </div>
          <h1 className="text-3xl font-bold">Pertanyaan yang Sering Diajukan</h1>
          <p className="text-white/70 mt-2">Jawaban atas pertanyaan umum tentang Setda Badung</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {faqs.map((kat) => (
          <div key={kat.kategori}>
            <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-primary rounded-full inline-block" />
              {kat.kategori}
            </h2>
            <div className="space-y-3">
              {kat.items.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}

        <div className="bg-primary-lighter rounded-2xl p-6 border border-primary/10 text-center">
          <p className="text-sm text-foreground mb-4">Tidak menemukan jawaban yang Anda cari?</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/layanan/pengaduan" className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors">
              Kirim Pertanyaan
            </Link>
            <Link href="/kontak" className="px-4 py-2 border border-primary/30 text-primary text-sm font-medium rounded-lg hover:bg-white transition-colors">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
