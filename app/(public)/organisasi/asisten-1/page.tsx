import AsistenDetailPage, { type AsistenData } from "@/components/organisasi/AsistenDetailPage";

const data: AsistenData = {
  nomor: 1,
  nama: "Asisten Pemerintahan dan Kesejahteraan Rakyat",
  namaSingkat: "Asisten Pemerintahan & Kesra",
  pejabat: "Ni Luh Suryaniti, S.Sos., M.Si.",
  warna: "blue",
  icon: "Landmark",
  deskripsi:
    "Asisten Pemerintahan dan Kesejahteraan Rakyat membantu Sekretaris Daerah dalam perumusan kebijakan, koordinasi pelaksanaan program, pelayanan administrasi, pemantauan, dan evaluasi di bidang pemerintahan, hukum, dan kesejahteraan rakyat sesuai peraturan perundang-undangan yang berlaku.",
  tugasPokok: [
    "Membantu Sekretaris Daerah dalam penyusunan kebijakan daerah di bidang pemerintahan dan hukum.",
    "Mengoordinasikan penyusunan kebijakan daerah di bidang kesejahteraan rakyat.",
    "Mengoordinasikan pelaksanaan tugas perangkat daerah di bidang pemerintahan, hukum, dan kesejahteraan rakyat.",
    "Memantau dan mengevaluasi pelaksanaan kebijakan daerah di bidang pemerintahan, hukum, dan kesejahteraan rakyat.",
    "Melaksanakan tugas kedinasan lain yang diberikan oleh Sekretaris Daerah sesuai bidang tugasnya.",
  ],
  fungsi: [
    "Penyusunan kebijakan daerah di bidang tata pemerintahan dan kerja sama daerah.",
    "Pengoordinasian dan fasilitasi urusan pemerintahan umum, ketentraman, ketertiban umum, dan perlindungan masyarakat.",
    "Pengoordinasian penyelenggaraan urusan pemerintahan di bidang kesejahteraan sosial, pendidikan, kesehatan, kebudayaan, kepemudaan, dan olahraga.",
    "Pengoordinasian penyusunan dan pengharmonisasian produk hukum daerah.",
    "Pembinaan dan pengawasan penyelenggaraan pemerintahan desa/kelurahan.",
    "Fasilitasi kerja sama daerah dengan pihak ketiga baik dalam negeri maupun luar negeri.",
    "Pengoordinasian pembinaan ideologi dan wawasan kebangsaan.",
  ],
  bagian: [
    {
      nama: "Bagian Tata Pemerintahan",
      kepala: "Made Surya Dharma, S.Sos., M.Si",
      tugasPokok: [
        "Menyusun bahan kebijakan urusan pemerintahan umum dan otonomi daerah.",
        "Memfasilitasi penyelenggaraan pemerintahan umum di wilayah Kabupaten Badung.",
        "Mengoordinasikan penyelenggaraan ketenteraman, ketertiban umum, dan perlindungan masyarakat.",
        "Memfasilitasi dan mengoordinasikan kerja sama daerah antar daerah maupun dengan pihak luar.",
        "Membina dan mengawasi penyelenggaraan pemerintahan desa dan kelurahan.",
        "Menyelenggarakan administrasi kependudukan dan pertanahan.",
      ],
    },
    {
      nama: "Bagian Hukum",
      kepala: "A.A. Gde Asteya Yudhya, SH",
      tugasPokok: [
        "Menyusun dan mengharmonisasikan peraturan perundang-undangan daerah (Perda, Perbup, SK Bupati).",
        "Memberikan bantuan hukum kepada unsur pemerintah daerah.",
        "Melakukan penyuluhan dan sosialisasi produk hukum daerah.",
        "Mengoordinasikan penanganan perkara dan sengketa hukum yang melibatkan pemerintah daerah.",
        "Mendokumentasikan dan mempublikasikan produk hukum daerah.",
      ],
    },
    {
      nama: "Bagian Kesejahteraan Rakyat",
      kepala: "I Putu Sudika, S.Sos",
      tugasPokok: [
        "Mengoordinasikan urusan kesejahteraan sosial, pemberdayaan masyarakat, dan penanggulangan kemiskinan.",
        "Memfasilitasi penyelenggaraan urusan pendidikan, kesehatan, dan keluarga berencana.",
        "Mengoordinasikan urusan keagamaan, kebudayaan, kepemudaan, dan olahraga.",
        "Mengoordinasikan urusan pemberdayaan perempuan dan perlindungan anak.",
        "Memfasilitasi penyelenggaraan sosial kemasyarakatan dan keagamaan.",
      ],
    },
    {
      nama: "Bagian Protokol dan Komunikasi Pimpinan",
      kepala: "Made Suardita, S.STP",
      tugasPokok: [
        "Menyelenggarakan protokol acara resmi pimpinan pemerintah daerah.",
        "Mengelola kegiatan kehumasan dan pemberitaan kegiatan pimpinan daerah.",
        "Mengoordinasikan peliputan dan dokumentasi kegiatan Bupati/Wakil Bupati.",
        "Menyusun bahan sambutan, naskah pidato, dan materi komunikasi publik pimpinan.",
        "Mengelola hubungan dengan media massa dan publikasi resmi pemerintah daerah.",
      ],
    },
  ],
  opdKoordinasi: [
    { nama: "Satuan Polisi Pamong Praja", singkatan: "Satpol PP" },
    { nama: "Badan Penanggulangan Bencana Daerah", singkatan: "BPBD" },
    { nama: "Dinas Pemberdayaan Masyarakat dan Desa", singkatan: "DPMD" },
    { nama: "Dinas Sosial", singkatan: "Dinsos" },
    { nama: "Dinas Tenaga Kerja", singkatan: "Disnaker" },
    { nama: "Dinas Kependudukan dan Pencatatan Sipil", singkatan: "Disdukcapil" },
    { nama: "Dinas Kebudayaan", singkatan: "Disbud" },
    { nama: "Dinas Pendidikan, Kepemudaan dan Olahraga", singkatan: "Disdikpora" },
    { nama: "Dinas Kesehatan", singkatan: "Dinkes" },
    { nama: "Dinas Pengendalian Penduduk, KB, PP dan PA", singkatan: "DP2KBP3A" },
    { nama: "Badan Kesatuan Bangsa dan Politik", singkatan: "Bakesbangpol" },
    { nama: "Inspektorat Daerah" },
    { nama: "Kecamatan (6 Kecamatan)" },
  ],
  dasarHukum: [
    "Peraturan Daerah Kabupaten Badung Nomor 20 Tahun 2016 tentang Pembentukan dan Susunan Perangkat Daerah Kabupaten Badung.",
    "Peraturan Bupati Badung Nomor 33 Tahun 2021 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi, serta Tata Kerja Perangkat Daerah Kabupaten Badung.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Sekretariat Daerah Kabupaten Badung.",
    "Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah sebagaimana telah diubah beberapa kali terakhir dengan Undang-Undang Nomor 9 Tahun 2015.",
    "Peraturan Pemerintah Nomor 18 Tahun 2016 tentang Perangkat Daerah.",
  ],
  nextAsisten: {
    label: "Asisten Perekonomian & Pembangunan",
    href: "/organisasi/asisten-2",
  },
  programPrioritas: [
    { judul: "Peningkatan Kualitas Pelayanan Pemerintahan Desa/Kelurahan", deskripsi: "Pembinaan dan peningkatan kapasitas pemerintahan desa dan kelurahan di 6 kecamatan dan 62 desa/kelurahan se-Kabupaten Badung." },
    { judul: "Fasilitasi Produk Hukum Daerah", deskripsi: "Harmonisasi regulasi dan penyusunan produk hukum daerah untuk mendukung tata kelola pemerintahan yang baik." },
    { judul: "Koordinasi Program Kesejahteraan Sosial", deskripsi: "Penguatan koordinasi program penanggulangan kemiskinan, kesejahteraan sosial, dan pemberdayaan masyarakat." },
    { judul: "Penguatan Ketentraman dan Ketertiban Umum", deskripsi: "Koordinasi penegakan peraturan daerah dan pemeliharaan ketentraman serta ketertiban umum di wilayah Kabupaten Badung." },
  ],
  profilPejabat: {
    periode: "2024 – sekarang",
  },
};

export default function Asisten1Page() {
  return <AsistenDetailPage data={data} />;
}
