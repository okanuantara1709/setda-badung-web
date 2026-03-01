import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

const footerLinks = [
  {
    title: "Tentang",
    links: [
      { label: "Tentang Setda", href: "/profil/tentang" },
      { label: "Visi & Misi", href: "/profil/visi-misi" },
      { label: "Struktur Organisasi", href: "/profil/struktur-organisasi" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "Berita", href: "/informasi/berita" },
      { label: "Pengumuman", href: "/informasi/pengumuman" },
      { label: "Agenda", href: "/informasi/agenda" },
      { label: "Galeri", href: "/informasi/galeri" },
    ],
  },
  {
    title: "Layanan",
    links: [
      { label: "Daftar Layanan", href: "/layanan" },
      { label: "PPID", href: "/ppid" },
      { label: "Transparansi", href: "/transparansi/anggaran" },
      { label: "Sidumas Badung", href: "https://sidumas.badungkab.go.id" },
    ],
  },
];

const externalLinks = [
  { label: "Portal Kabupaten Badung", href: "https://badungkab.go.id" },
  { label: "PPID Badung", href: "https://ppid.badungkab.go.id" },
  { label: "JDIH Badung", href: "https://jdih.badungkab.go.id" },
  { label: "LPSE Badung", href: "https://lpse.badungkab.go.id" },
];

export default function Footer() {
  return (
    <footer>
      <div className="bg-gradient-to-br from-primary-dark via-primary to-primary-dark/90 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm font-medium text-white/80">
            Butuh bantuan? Hubungi kami atau kunjungi kantor kami langsung.
          </p>
          <Link
            href="/kontak"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg shadow-rose-600/25"
          >
            <Phone className="w-4 h-4" />
            Hubungi Kami
          </Link>
        </div>
      </div>

      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0 p-1.5">
                  <Image
                    src="/logo-badung.png"
                    alt="Logo Kabupaten Badung"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs text-white/50">Pemerintah Kabupaten Badung</p>
                  <p className="font-bold text-white">Sekretariat Daerah</p>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-6">
                Membantu Bupati dalam penyusunan kebijakan dan pengoordinasian administratif terhadap pelaksanaan tugas Perangkat Daerah serta pelayanan administratif.
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-3 text-sm text-white/50">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                  <span>Jl. Raya Sempidi, Mengwi, Kabupaten Badung, Bali 80351</span>
                </div>
                <a href="tel:+62361419888" className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 shrink-0 text-accent" />
                  <span>(0361) 419888</span>
                </a>
                <a href="mailto:setda@badungkab.go.id" className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 shrink-0 text-accent" />
                  <span>setda@badungkab.go.id</span>
                </a>
                <div className="flex items-start gap-3 text-sm text-white/50">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p>Senin – Kamis: 08.00 – 16.00 WITA</p>
                    <p>Jumat: 08.00 – 16.30 WITA</p>
                  </div>
                </div>
              </div>
            </div>

            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-white/60 hover:text-accent transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-white/60 hover:text-accent transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">
                Tautan
              </h3>
              <ul className="space-y-2.5">
                {externalLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-white/60 hover:text-accent transition-colors"
                    >
                      {link.label}
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} Sekretariat Daerah Kabupaten Badung. Hak cipta dilindungi.
            </p>
            <p className="text-xs text-white/30">
              Pemerintah Kabupaten Badung — Bali, Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
