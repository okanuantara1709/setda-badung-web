import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Perencanaan & Keuangan",
  namaSingkat: "Perencanaan & Keuangan",
  slug: "bag-renkeu",
  kepala: "A.A. Gede Rahmadi, SH",
  foto: null,
  asisten: { nomor: 3, nama: "Asisten Administrasi Umum", href: "/organisasi/asisten-3" },
  icon: "Banknote",
  deskripsi:
    "Bagian Perencanaan dan Keuangan mempunyai tugas membantu Asisten Administrasi Umum dalam penyelenggaraan perencanaan program dan anggaran, pengelolaan keuangan dan penatausahaan, serta evaluasi dan pelaporan keuangan di lingkungan Sekretariat Daerah Kabupaten Badung.",
  tugasPokok: [
    "Menyusun Rencana Kerja dan Anggaran (RKA) serta Dokumen Pelaksanaan Anggaran (DPA) Setda.",
    "Mengelola penatausahaan keuangan Sekretariat Daerah Kabupaten Badung.",
    "Melaksanakan verifikasi dan pengendalian Surat Pertanggungjawaban (SPJ) seluruh bagian.",
    "Menyusun laporan keuangan bulanan, triwulanan, dan tahunan Setda.",
    "Mengoordinasikan penyusunan program dan kegiatan Sekretariat Daerah.",
    "Melaksanakan evaluasi dan pelaporan kinerja keuangan Setda.",
  ],
  fungsi: [
    "Penyusunan RKA, DPA, dan dokumen perencanaan anggaran Sekretariat Daerah.",
    "Pengelolaan penatausahaan keuangan dan perbendaharaan Setda.",
    "Verifikasi dan pengendalian pertanggungjawaban keuangan seluruh bagian Setda.",
    "Penyusunan laporan keuangan periodik Sekretariat Daerah.",
    "Koordinasi penyusunan program dan kegiatan Setda.",
    "Evaluasi dan pelaporan realisasi anggaran Sekretariat Daerah.",
  ],
  subbagian: [
    {
      nama: "Subbagian Perencanaan & Program Setda",
      tugasPokok: [
        "Menyusun Rencana Strategis (Renstra) dan Rencana Kerja (Renja) Sekretariat Daerah.",
        "Mengkoordinasikan penyusunan RKA dan DPA Sekretariat Daerah Kabupaten Badung.",
        "Menyinkronkan program dan kegiatan Setda dengan RKPD dan APBD.",
        "Menyiapkan bahan perencanaan dan program kerja tahunan Sekretariat Daerah.",
      ],
    },
    {
      nama: "Subbagian Keuangan & Penatausahaan",
      tugasPokok: [
        "Melaksanakan penatausahaan keuangan dan perbendaharaan Sekretariat Daerah.",
        "Mengelola administrasi gaji dan tunjangan aparatur Sekretariat Daerah.",
        "Memproses pencairan dana dan penerbitan Surat Perintah Membayar (SPM).",
        "Mengelola kas dan rekening Sekretariat Daerah sesuai ketentuan berlaku.",
      ],
    },
    {
      nama: "Subbagian Evaluasi & Pelaporan",
      tugasPokok: [
        "Menyusun laporan keuangan bulanan, triwulanan, dan tahunan Sekretariat Daerah.",
        "Melaksanakan verifikasi dan pengendalian SPJ keuangan seluruh bagian di Setda.",
        "Menyiapkan bahan tanggapan dan tindak lanjut hasil pemeriksaan BPK/Inspektorat.",
        "Menyusun laporan realisasi anggaran dan evaluasi kinerja keuangan Setda.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Penyusunan RKA/DPA Setda", deskripsi: "Koordinasi dan penyusunan Rencana Kerja dan Anggaran (RKA) serta Dokumen Pelaksanaan Anggaran (DPA) Sekretariat Daerah yang tersinkronisasi dengan APBD Kabupaten Badung." },
    { judul: "Laporan Keuangan Bulanan", deskripsi: "Penyusunan laporan keuangan bulanan Sekretariat Daerah secara akurat dan tepat waktu sebagai instrumen pengendalian dan pertanggungjawaban keuangan daerah." },
    { judul: "Verifikasi SPJ Seluruh Bagian", deskripsi: "Pelaksanaan verifikasi dan pengendalian Surat Pertanggungjawaban (SPJ) keuangan dari seluruh bagian di lingkungan Sekretariat Daerah untuk memastikan kepatuhan terhadap ketentuan pengelolaan keuangan daerah." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 17 Tahun 2003 tentang Keuangan Negara.",
    "Peraturan Pemerintah Nomor 12 Tahun 2019 tentang Pengelolaan Keuangan Daerah.",
    "Peraturan Menteri Dalam Negeri Nomor 77 Tahun 2020 tentang Pedoman Teknis Pengelolaan Keuangan Daerah.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Umum", href: "/organisasi/bag-umum" },
};

export default function BagRenkeuPage() {
  return <BagianDetailPage data={data} />;
}
