import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Administrasi Pembangunan",
  namaSingkat: "Administrasi Pembangunan",
  slug: "bag-admpem",
  kepala: "A.A. Putri Mas Agung, ST",
  foto: null,
  asisten: { nomor: 2, nama: "Asisten Perekonomian & Pembangunan", href: "/organisasi/asisten-2" },
  icon: "ClipboardList",
  deskripsi:
    "Bagian Administrasi Pembangunan mempunyai tugas membantu Asisten Perekonomian dan Pembangunan dalam penyelenggaraan koordinasi, pengendalian, dan evaluasi administrasi pembangunan daerah, sinkronisasi program dan anggaran, serta penyusunan laporan pembangunan Pemerintah Kabupaten Badung.",
  tugasPokok: [
    "Mengoordinasikan penyusunan program dan anggaran pembangunan daerah.",
    "Melaksanakan pengendalian dan evaluasi pelaksanaan program pembangunan di seluruh perangkat daerah.",
    "Menyinkronkan program RKPD dengan rencana kerja perangkat daerah.",
    "Memantau realisasi fisik dan keuangan program pembangunan OPD secara berkala.",
    "Menyusun Laporan Keterangan Pertanggungjawaban (LKPJ) Bupati.",
    "Mengoordinasikan pelaporan kinerja pembangunan daerah lintas sektor.",
  ],
  fungsi: [
    "Penyiapan bahan koordinasi dan sinkronisasi program serta anggaran pembangunan daerah.",
    "Pengendalian dan evaluasi realisasi fisik dan keuangan program pembangunan OPD.",
    "Penyusunan Laporan Keterangan Pertanggungjawaban (LKPJ) Bupati Badung.",
    "Pengoordinasian penyusunan Rencana Kerja Pemerintah Daerah (RKPD).",
    "Penyusunan laporan berkala realisasi pembangunan daerah.",
    "Pelayanan administrasi teknis di bidang administrasi pembangunan.",
  ],
  subbagian: [
    {
      nama: "Subbagian Penyusunan Program & Anggaran",
      tugasPokok: [
        "Mengoordinasikan dan menyinkronkan penyusunan RKPD dengan rencana kerja OPD.",
        "Menyiapkan bahan kebijakan penyusunan program dan anggaran pembangunan daerah.",
        "Memfasilitasi proses musrenbang dan sinkronisasi perencanaan pembangunan.",
        "Menyusun bahan rekapitulasi program dan kegiatan pembangunan daerah.",
      ],
    },
    {
      nama: "Subbagian Pengendalian & Evaluasi",
      tugasPokok: [
        "Memantau dan mengevaluasi realisasi fisik dan keuangan program pembangunan OPD.",
        "Menyusun laporan evaluasi pelaksanaan program pembangunan secara berkala.",
        "Melaksanakan koordinasi pengendalian pembangunan lintas sektor dan OPD.",
        "Menyiapkan bahan tindak lanjut hasil evaluasi kinerja pembangunan daerah.",
      ],
    },
    {
      nama: "Subbagian Pelaporan Pembangunan",
      tugasPokok: [
        "Menyusun dan mengompilasi Laporan Keterangan Pertanggungjawaban (LKPJ) Bupati.",
        "Menyiapkan bahan penyusunan laporan realisasi pembangunan triwulanan dan tahunan.",
        "Mengoordinasikan penyusunan laporan kinerja pemerintah daerah (LKPD/SAKIP).",
        "Mendokumentasikan dan mengarsipkan laporan pelaksanaan program pembangunan.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Sinkronisasi RKPD", deskripsi: "Program sinkronisasi Rencana Kerja Pemerintah Daerah (RKPD) dengan rencana kerja seluruh Perangkat Daerah untuk memastikan keselarasan perencanaan pembangunan Kabupaten Badung." },
    { judul: "Monitoring Fisik & Keuangan OPD", deskripsi: "Pemantauan rutin realisasi fisik dan keuangan program pembangunan di seluruh Organisasi Perangkat Daerah (OPD) sebagai instrumen pengendalian pembangunan daerah." },
    { judul: "Penyusunan LKPJ Bupati", deskripsi: "Kompilasi dan penyusunan Laporan Keterangan Pertanggungjawaban Bupati Badung kepada DPRD sebagai bentuk akuntabilitas pelaksanaan pemerintahan dan pembangunan daerah." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah.",
    "Peraturan Pemerintah Nomor 12 Tahun 2019 tentang Pengelolaan Keuangan Daerah.",
    "Peraturan Menteri Dalam Negeri Nomor 86 Tahun 2017 tentang Perencanaan Pembangunan Daerah.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Perekonomian", href: "/organisasi/bag-perekonomian" },
  nextBagian: { label: "Bagian Sumber Daya Alam", href: "/organisasi/bag-sda" },
};

export default function BagAdmpemPage() {
  return <BagianDetailPage data={data} />;
}
