import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Perekonomian",
  namaSingkat: "Perekonomian",
  slug: "bag-perekonomian",
  kepala: "A.A. Sagung Rosyawati, SE, MM",
  foto: null,
  asisten: { nomor: 2, nama: "Asisten Perekonomian & Pembangunan", href: "/organisasi/asisten-2" },
  icon: "TrendingUp",
  deskripsi:
    "Bagian Perekonomian mempunyai tugas membantu Asisten Perekonomian dan Pembangunan dalam penyelenggaraan koordinasi, pembinaan, dan evaluasi di bidang perekonomian daerah, pengelolaan BUMD, fasilitasi investasi, perdagangan, serta ketahanan pangan dan pertanian di wilayah Kabupaten Badung.",
  tugasPokok: [
    "Mengkoordinasikan kebijakan di bidang perekonomian, keuangan daerah, dan BUMD.",
    "Memfasilitasi dan mendorong pertumbuhan investasi serta perdagangan di Kabupaten Badung.",
    "Memantau kinerja Badan Usaha Milik Daerah (BUMD) dan memberikan rekomendasi kebijakan.",
    "Mengoordinasikan program ketahanan pangan dan pemberdayaan sektor pertanian.",
    "Menyusun laporan evaluasi ekonomi daerah secara berkala.",
    "Menyelenggarakan koordinasi lintas sektor terkait pengembangan potensi ekonomi daerah.",
  ],
  fungsi: [
    "Penyiapan bahan koordinasi dan perumusan kebijakan di bidang perekonomian daerah.",
    "Pemantauan dan evaluasi kinerja BUMD serta badan usaha lainnya milik daerah.",
    "Fasilitasi pengembangan investasi, perdagangan, dan koperasi di Kabupaten Badung.",
    "Koordinasi program ketahanan pangan, pertanian, dan pemberdayaan ekonomi masyarakat.",
    "Penyusunan laporan ekonomi daerah triwulanan dan tahunan.",
    "Pelayanan administrasi dan teknis di bidang perekonomian.",
  ],
  subbagian: [
    {
      nama: "Subbagian Perekonomian & BUMD",
      tugasPokok: [
        "Menyiapkan bahan koordinasi dan evaluasi kinerja Badan Usaha Milik Daerah (BUMD).",
        "Memantau perkembangan indikator ekonomi daerah dan menyusun laporan triwulanan.",
        "Mengoordinasikan kebijakan keuangan daerah terkait penyertaan modal BUMD.",
        "Menyusun bahan rekomendasi kebijakan pengembangan BUMD Kabupaten Badung.",
      ],
    },
    {
      nama: "Subbagian Investasi & Perdagangan",
      tugasPokok: [
        "Memfasilitasi dan mendorong masuknya investasi ke Kabupaten Badung.",
        "Mengoordinasikan promosi investasi dan pengembangan perdagangan daerah.",
        "Menyiapkan bahan kebijakan terkait perizinan dan kemudahan berusaha.",
        "Mengoordinasikan pengembangan koperasi, usaha kecil, dan menengah.",
      ],
    },
    {
      nama: "Subbagian Ketahanan Pangan & Pertanian",
      tugasPokok: [
        "Mengoordinasikan program ketahanan pangan daerah lintas perangkat daerah.",
        "Memfasilitasi pengembangan pertanian, peternakan, dan perikanan di Kabupaten Badung.",
        "Menyiapkan bahan evaluasi program ketahanan pangan dan ketersediaan pangan daerah.",
        "Mengoordinasikan kebijakan perlindungan lahan pertanian dan pemberdayaan petani.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Monitoring BUMD Kabupaten Badung", deskripsi: "Pemantauan dan evaluasi kinerja Badan Usaha Milik Daerah secara berkala untuk memastikan kontribusi optimal BUMD terhadap Pendapatan Asli Daerah." },
    { judul: "Fasilitasi Investasi Daerah", deskripsi: "Program fasilitasi dan promosi investasi untuk mendorong masuknya modal ke Kabupaten Badung guna mendukung pertumbuhan ekonomi daerah yang berkelanjutan." },
    { judul: "Laporan Ekonomi Daerah Triwulan", deskripsi: "Penyusunan laporan evaluasi ekonomi daerah secara triwulanan sebagai dasar pengambilan kebijakan ekonomi Pemerintah Kabupaten Badung." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah.",
    "Peraturan Pemerintah Nomor 54 Tahun 2017 tentang Badan Usaha Milik Daerah.",
    "Peraturan Presiden Nomor 16 Tahun 2018 tentang Pengadaan Barang/Jasa Pemerintah.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  nextBagian: { label: "Bagian Administrasi Pembangunan", href: "/organisasi/bag-admpem" },
};

export default function BagPerekonomianPage() {
  return <BagianDetailPage data={data} />;
}
