import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Tata Pemerintahan",
  namaSingkat: "Tata Pemerintahan",
  slug: "bag-tatapem",
  kepala: "Made Surya Dharma, S.Sos., M.Si",
  foto: null,
  asisten: { nomor: 1, nama: "Asisten Pemerintahan & Kesra", href: "/organisasi/asisten-1" },
  icon: "Landmark",
  deskripsi:
    "Bagian Tata Pemerintahan mempunyai tugas membantu Asisten Pemerintahan dan Kesejahteraan Rakyat dalam penyusunan bahan kebijakan dan koordinasi penyelenggaraan urusan pemerintahan umum, otonomi daerah, kerja sama, pertanahan, serta pembinaan penyelenggaraan pemerintahan kecamatan dan desa/kelurahan di wilayah Kabupaten Badung.",
  tugasPokok: [
    "Menyusun bahan kebijakan urusan pemerintahan umum dan otonomi daerah.",
    "Memfasilitasi penyelenggaraan pemerintahan umum di wilayah Kabupaten Badung.",
    "Mengoordinasikan penyelenggaraan ketenteraman, ketertiban umum, dan perlindungan masyarakat.",
    "Memfasilitasi dan mengoordinasikan kerja sama daerah antar daerah maupun dengan pihak luar.",
    "Membina dan mengawasi penyelenggaraan pemerintahan desa dan kelurahan.",
    "Menyelenggarakan administrasi kependudukan dan pertanahan.",
    "Mengoordinasikan penyusunan Laporan Penyelenggaraan Pemerintahan Daerah (LPPD).",
  ],
  fungsi: [
    "Penyusunan bahan kebijakan pemerintahan umum, otonomi daerah, dan desentralisasi.",
    "Penyelenggaraan koordinasi urusan ketentraman, ketertiban umum, dan perlindungan masyarakat.",
    "Fasilitasi kerja sama daerah dengan pemerintah pusat, daerah lain, dan pihak ketiga.",
    "Pembinaan penyelenggaraan pemerintahan kecamatan, desa, dan kelurahan.",
    "Pengelolaan administrasi dan koordinasi urusan pertanahan daerah.",
    "Penyusunan LPPD dan evaluasi kinerja penyelenggaraan pemerintahan daerah.",
  ],
  subbagian: [
    {
      nama: "Subbagian Pemerintahan Umum & Otonomi Daerah",
      tugasPokok: [
        "Menyiapkan bahan penyusunan kebijakan penyelenggaraan pemerintahan umum.",
        "Memfasilitasi koordinasi urusan otonomi daerah dan desentralisasi.",
        "Mengoordinasikan penyusunan LPPD tahunan dan akhir masa jabatan Bupati.",
        "Memfasilitasi evaluasi kinerja penyelenggaraan pemerintahan daerah.",
      ],
    },
    {
      nama: "Subbagian Pembinaan Wilayah & Kecamatan",
      tugasPokok: [
        "Melaksanakan pembinaan dan pengawasan penyelenggaraan pemerintahan kecamatan.",
        "Memfasilitasi penyelenggaraan Pemilihan Kepala Desa (Pilkades) dan pengisian perangkat desa.",
        "Mengoordinasikan evaluasi kinerja pemerintahan 62 desa dan kelurahan se-Kabupaten Badung.",
        "Memfasilitasi penyusunan peraturan desa dan produk hukum desa.",
      ],
    },
    {
      nama: "Subbagian Kerja Sama & Pertanahan",
      tugasPokok: [
        "Memfasilitasi kerja sama daerah dengan pemerintah pusat dan daerah lain.",
        "Menyiapkan bahan perjanjian kerja sama dan nota kesepahaman daerah.",
        "Mengoordinasikan penyelesaian permasalahan pertanahan daerah.",
        "Melaksanakan administrasi dan penatausahaan aset tanah milik pemerintah daerah.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Evaluasi Penyelenggaraan Pemerintahan Desa/Kelurahan", deskripsi: "Program evaluasi berkala terhadap 62 desa dan kelurahan di 6 kecamatan se-Kabupaten Badung untuk meningkatkan kualitas tata kelola pemerintahan desa." },
    { judul: "Fasilitasi Pemilihan Kepala Desa (Pilkades)", deskripsi: "Koordinasi dan fasilitasi pelaksanaan Pilkades serentak serta pengisian jabatan kepala desa yang lowong di seluruh wilayah Kabupaten Badung." },
    { judul: "Penyusunan LPPD Kabupaten Badung", deskripsi: "Koordinasi penyusunan Laporan Penyelenggaraan Pemerintahan Daerah (LPPD) sebagai bentuk akuntabilitas penyelenggaraan otonomi daerah." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah.",
    "Undang-Undang Nomor 6 Tahun 2014 tentang Desa.",
    "Peraturan Pemerintah Nomor 17 Tahun 2018 tentang Kecamatan.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  nextBagian: { label: "Bagian Hukum", href: "/organisasi/bag-hukum" },
};

export default function BagTatapemPage() {
  return <BagianDetailPage data={data} />;
}
