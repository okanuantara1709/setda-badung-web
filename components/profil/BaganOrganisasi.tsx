"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Download, Users } from "lucide-react";

type Bagian = { nama: string; kepala: string };
type Asisten = { nama: string; pejabat: string; bagian: Bagian[]; warna: string; warnaRing: string; warnaText: string; warnaBg: string };
type StafAhli = { bidang: string; nama: string };

const asisten: Asisten[] = [
  {
    nama: "Asisten Pemerintahan dan Kesejahteraan Rakyat",
    pejabat: "Ni Luh Suryaniti, S.Sos., M.Si.",
    warna: "border-blue-500",
    warnaRing: "ring-blue-200",
    warnaText: "text-blue-700",
    warnaBg: "bg-blue-50",
    bagian: [
      { nama: "Bagian Tata Pemerintahan", kepala: "Made Surya Dharma, S.Sos., M.Si" },
      { nama: "Bagian Hukum", kepala: "A.A. Gde Asteya Yudhya, SH" },
      { nama: "Bagian Kesejahteraan Rakyat", kepala: "I Putu Sudika, S.Sos" },
      { nama: "Bagian Protokol dan Komunikasi Pimpinan", kepala: "Made Suardita, S.STP" },
    ],
  },
  {
    nama: "Asisten Perekonomian dan Pembangunan",
    pejabat: "Dr. Ir. I Made Agus Aryawan, S.T., M.T.",
    warna: "border-emerald-500",
    warnaRing: "ring-emerald-200",
    warnaText: "text-emerald-700",
    warnaBg: "bg-emerald-50",
    bagian: [
      { nama: "Bagian Perekonomian", kepala: "A.A. Sagung Rosyawati, SE, MM" },
      { nama: "Bagian Administrasi Pembangunan", kepala: "A.A. Putri Mas Agung, ST" },
      { nama: "Bagian Sumber Daya Alam", kepala: "I Made Adi Adnyana, S.P., M.A.P" },
      { nama: "Bagian Pengadaan Barang dan Jasa", kepala: "I Dewa Gede Sudirawan, S.IP., M.Si" },
    ],
  },
  {
    nama: "Asisten Administrasi Umum",
    pejabat: "Dr. I Wayan Wijana, S.Sos., M.Si.",
    warna: "border-purple-500",
    warnaRing: "ring-purple-200",
    warnaText: "text-purple-700",
    warnaBg: "bg-purple-50",
    bagian: [
      { nama: "Bagian Organisasi", kepala: "Plt. Agus Ari Brata, SE, M.Si" },
      { nama: "Bagian Kerja Sama", kepala: "Ida Ayu Yutri Indahgustari, SE., MM" },
      { nama: "Bagian Umum", kepala: "I Nyoman Artaka, S.H., MAP" },
      { nama: "Bagian Perencanaan dan Keuangan", kepala: "A.A. Gede Rahmadi, SH" },
    ],
  },
];

const stafAhli: StafAhli[] = [
  { bidang: "Kemasyarakatan dan SDM", nama: "I Gusti Ngurah Raka Sukaeling, S.Sos., M.AP." },
  { bidang: "Pemerintahan, Hukum dan Politik", nama: "A.A. Ngurah Raka Sukadana, SP., M.Si." },
  { bidang: "Ekonomi, Keuangan dan Pembangunan", nama: "I Gusti Ngurah Gede Jaya Saputra, S.STP." },
];

function AsistenCard({ data, defaultOpen }: { data: Asisten; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? true);

  return (
    <div className={`rounded-2xl border-2 ${data.warna} bg-white shadow-sm overflow-hidden`}>
      <button
        className={`w-full text-left p-5 flex items-start gap-3 ${data.warnaBg} transition-colors hover:brightness-95`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-full ${data.warnaBg} ring-2 ${data.warnaRing} flex items-center justify-center`}>
          <Users size={14} className={data.warnaText} />
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-[10px] font-semibold uppercase tracking-wider ${data.warnaText} mb-0.5`}>Asisten</p>
          <p className="font-bold text-sm text-foreground leading-snug">{data.nama}</p>
          <p className="text-xs text-muted-foreground mt-1">{data.pejabat}</p>
        </div>
        <div className={`flex-shrink-0 mt-1 ${data.warnaText}`}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-3 space-y-2">
          {data.bagian.map((bag, i) => (
            <div key={bag.nama} className="flex items-start gap-3 bg-muted/50 rounded-xl p-3 border border-border/50">
              <div className={`flex-shrink-0 w-5 h-5 rounded-full ${data.warnaBg} ring-1 ${data.warnaRing} flex items-center justify-center mt-0.5`}>
                <span className={`text-[9px] font-bold ${data.warnaText}`}>{i + 1}</span>
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-foreground text-xs leading-snug">{bag.nama}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{bag.kepala}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BaganOrganisasi() {
  const [stafOpen, setStafOpen] = useState(true);

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <a
          href="#"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-white text-sm font-medium text-muted-foreground hover:bg-muted transition-colors shadow-sm"
        >
          <Download size={14} />
          Unduh Bagan
        </a>
      </div>

      <div className="flex flex-col items-center gap-0">
        <div className="relative w-full max-w-sm mx-auto">
          <div className="bg-primary text-primary-foreground rounded-2xl px-8 py-6 text-center shadow-lg border-4 border-primary/20">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
              <Users size={22} className="text-white" />
            </div>
            <p className="text-xs text-white/60 uppercase tracking-wider mb-1">Sekretaris Daerah</p>
            <p className="text-base font-bold text-white leading-snug">Dr. Ir. Ida Bagus Surya Suamba, ST., MT.</p>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-full w-0.5 h-8 bg-border" />
        </div>
      </div>

      <div className="pt-4 border-t border-dashed border-border">
        <button
          className="flex items-center gap-2 mb-4 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mx-auto"
          onClick={() => setStafOpen((v) => !v)}
          aria-expanded={stafOpen}
        >
          <Users size={14} />
          Staf Ahli Bupati
          {stafOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${stafOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {stafAhli.map((staf) => (
              <div key={staf.bidang} className="p-4 bg-white rounded-xl border border-border shadow-sm text-center">
                <div className="w-8 h-8 rounded-full bg-amber-50 ring-2 ring-amber-200 flex items-center justify-center mx-auto mb-2">
                  <Users size={14} className="text-amber-600" />
                </div>
                <p className="text-[10px] text-amber-600 font-semibold uppercase tracking-wide mb-1">Staf Ahli Bidang</p>
                <p className="text-xs font-bold text-foreground leading-snug mb-1">{staf.bidang}</p>
                <p className="text-[11px] text-muted-foreground">{staf.nama}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-border" />
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Asisten Sekretaris Daerah</p>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {asisten.map((ast) => (
            <AsistenCard key={ast.nama} data={ast} defaultOpen={true} />
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground pt-4 border-t border-border">
        Berdasarkan Perbup Badung No. 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Sekretariat Daerah Kabupaten Badung
      </p>
    </div>
  );
}
