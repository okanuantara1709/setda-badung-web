import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Kerja Sama",
  namaSingkat: "Kerja Sama",
  slug: "bag-kerjasama",
  kepala: "Ida Ayu Yutri Indahgustari, SE., MM",
  foto: null,
  asisten: { nomor: 3, nama: "Asisten Administrasi Umum", href: "/organisasi/asisten-3" },
  icon: "Globe",
  deskripsi:
    "Bagian Kerja Sama mempunyai tugas membantu Asisten Administrasi Umum dalam penyelenggaraan koordinasi, fasilitasi, dan pelaporan kerja sama daerah, baik kerja sama dalam negeri maupun kerja sama luar negeri termasuk program sister city, serta kerja sama antara BUMD dengan pihak swasta di Kabupaten Badung.",
  tugasPokok: [
    "Memfasilitasi dan mengoordinasikan kerja sama daerah dengan pemerintah daerah lain di dalam negeri.",
    "Mengelola dan mengoordinasikan kerja sama luar negeri dan program sister city Kabupaten Badung.",
    "Memfasilitasi kerja sama BUMD dengan mitra swasta dalam dan luar negeri.",
    "Mengelola dokumen Memorandum of Understanding (MoU) dan perjanjian kerja sama aktif.",
    "Menyusun laporan evaluasi dan monitoring pelaksanaan kerja sama daerah.",
    "Mengoordinasikan sosialisasi dan pembinaan kerja sama daerah lintas OPD.",
  ],
  fungsi: [
    "Penyiapan bahan koordinasi dan fasilitasi kerja sama daerah dalam negeri.",
    "Pengelolaan kerja sama luar negeri, sister city, dan hubungan internasional daerah.",
    "Fasilitasi kerja sama BUMD dengan pihak swasta dalam dan luar negeri.",
    "Pengelolaan administrasi dan dokumentasi MoU serta perjanjian kerja sama.",
    "Pemantauan, evaluasi, dan pelaporan pelaksanaan kerja sama daerah.",
    "Pelayanan administrasi teknis di bidang kerja sama daerah.",
  ],
  subbagian: [
    {
      nama: "Subbagian Kerja Sama Dalam Negeri",
      tugasPokok: [
        "Memfasilitasi kerja sama antara Kabupaten Badung dengan pemerintah daerah lain di Indonesia.",
        "Menyiapkan bahan penyusunan dan evaluasi MoU kerja sama dalam negeri.",
        "Mengoordinasikan kerja sama dengan lembaga pemerintah pusat dan BUMN.",
        "Memantau pelaksanaan perjanjian kerja sama dalam negeri yang aktif.",
      ],
    },
    {
      nama: "Subbagian Kerja Sama Luar Negeri & Sister City",
      tugasPokok: [
        "Mengelola dan mengembangkan program sister city Kabupaten Badung dengan kota mitra luar negeri.",
        "Memfasilitasi kerja sama bilateral dan multilateral pemerintah daerah dengan mitra internasional.",
        "Menyiapkan bahan dan administrasi perjalanan dinas luar negeri pimpinan daerah.",
        "Mengoordinasikan protokol dan komunikasi dengan perwakilan diplomatik asing.",
      ],
    },
    {
      nama: "Subbagian Fasilitasi & Pelaporan",
      tugasPokok: [
        "Menyusun laporan monitoring dan evaluasi pelaksanaan kerja sama daerah secara berkala.",
        "Mengelola basis data dan dokumentasi seluruh MoU serta perjanjian kerja sama aktif.",
        "Memfasilitasi kerja sama BUMD Badung dengan mitra swasta dalam dan luar negeri.",
        "Mengoordinasikan sosialisasi mekanisme dan prosedur kerja sama kepada OPD terkait.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Pengelolaan MoU Aktif", deskripsi: "Pengelolaan dan pemantauan seluruh Memorandum of Understanding (MoU) dan perjanjian kerja sama aktif Pemerintah Kabupaten Badung secara terstruktur dan akuntabel." },
    { judul: "Sister City Kabupaten Badung", deskripsi: "Pengembangan dan penguatan hubungan sister city Kabupaten Badung dengan kota-kota mitra di luar negeri sebagai sarana pertukaran pengetahuan, budaya, dan peningkatan investasi daerah." },
    { judul: "Kerja Sama BUMD dengan Swasta", deskripsi: "Fasilitasi kerja sama strategis antara Badan Usaha Milik Daerah (BUMD) Kabupaten Badung dengan mitra swasta untuk memperkuat kapasitas dan kontribusi BUMD terhadap perekonomian daerah." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah.",
    "Peraturan Pemerintah Nomor 28 Tahun 2018 tentang Kerja Sama Daerah.",
    "Peraturan Menteri Dalam Negeri Nomor 22 Tahun 2020 tentang Tata Cara Kerja Sama Daerah.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Organisasi", href: "/organisasi/bag-organisasi" },
  nextBagian: { label: "Bagian Umum", href: "/organisasi/bag-umum" },
};

export default function BagKerjasamaPage() {
  return <BagianDetailPage data={data} />;
}
