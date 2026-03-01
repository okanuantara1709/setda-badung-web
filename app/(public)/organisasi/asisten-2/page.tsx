import AsistenDetailPage, { type AsistenData } from "@/components/organisasi/AsistenDetailPage";

const data: AsistenData = {
  nomor: 2,
  nama: "Asisten Perekonomian dan Pembangunan",
  namaSingkat: "Asisten Perekonomian & Pembangunan",
  pejabat: "Dr. Ir. I Made Agus Aryawan, S.T., M.T.",
  warna: "amber",
  icon: "TrendingUp",
  deskripsi:
    "Asisten Perekonomian dan Pembangunan membantu Sekretaris Daerah dalam perumusan kebijakan dan pengoordinasian penyelenggaraan bidang perekonomian, pembangunan, sumber daya alam, serta pengadaan barang dan jasa. Asisten ini berperan strategis dalam mendorong pertumbuhan ekonomi, pembangunan infrastruktur, dan pengelolaan sumber daya alam Kabupaten Badung secara berkelanjutan.",
  tugasPokok: [
    "Membantu Sekretaris Daerah dalam penyusunan kebijakan daerah di bidang perekonomian dan sumber daya alam.",
    "Mengoordinasikan penyusunan kebijakan daerah di bidang administrasi pembangunan.",
    "Mengoordinasikan pelaksanaan tugas perangkat daerah di bidang perekonomian, pembangunan, dan sumber daya alam.",
    "Memantau dan mengevaluasi pelaksanaan kebijakan daerah di bidang perekonomian dan pembangunan.",
    "Mengoordinasikan proses pengadaan barang dan jasa pemerintah daerah.",
    "Melaksanakan tugas kedinasan lain yang diberikan oleh Sekretaris Daerah sesuai bidang tugasnya.",
  ],
  fungsi: [
    "Pengoordinasian urusan perindustrian, perdagangan, koperasi, usaha mikro kecil dan menengah.",
    "Pengoordinasian urusan badan usaha milik daerah, penanaman modal, dan pelayanan terpadu satu pintu.",
    "Pengoordinasian urusan pekerjaan umum, penataan ruang, perumahan rakyat, dan kawasan permukiman.",
    "Pengoordinasian urusan pariwisata, ketahanan pangan, pertanian, peternakan, dan perkebunan.",
    "Pengoordinasian urusan lingkungan hidup, kehutanan, kelautan, dan perikanan.",
    "Pengoordinasian urusan energi dan sumber daya mineral.",
    "Pengoordinasian perencanaan pembangunan daerah, penelitian, pengembangan, dan statistik.",
    "Pengelolaan dan pengoordinasian proses pengadaan barang/jasa pemerintah daerah.",
    "Fasilitasi dan pengembangan investasi daerah.",
  ],
  bagian: [
    {
      nama: "Bagian Perekonomian",
      kepala: "A.A. Sagung Rosyawati, SE, MM",
      tugasPokok: [
        "Mengoordinasikan urusan perekonomian daerah meliputi perdagangan, industri, koperasi, dan UMKM.",
        "Menyusun bahan kebijakan pengembangan badan usaha milik daerah (BUMD).",
        "Memfasilitasi pengembangan investasi dan kemudahan berusaha di Kabupaten Badung.",
        "Mengoordinasikan kebijakan ketahanan pangan dan pengelolaan sumber daya alam.",
        "Memantau perkembangan perekonomian daerah dan menyusun laporan analisis ekonomi.",
      ],
    },
    {
      nama: "Bagian Administrasi Pembangunan",
      kepala: "A.A. Putri Mas Agung, ST",
      tugasPokok: [
        "Mengoordinasikan perencanaan, pelaksanaan, pengendalian, dan evaluasi program pembangunan daerah.",
        "Menyusun bahan kebijakan administrasi pengelolaan program dan kegiatan pembangunan.",
        "Memantau dan mengevaluasi capaian kinerja pelaksanaan program pembangunan.",
        "Menghimpun dan mengolah laporan pelaksanaan program pembangunan dari seluruh OPD.",
        "Mengoordinasikan penyusunan laporan kinerja pembangunan daerah (LKPJ, LPPD).",
      ],
    },
    {
      nama: "Bagian Sumber Daya Alam",
      kepala: "I Made Adi Adnyana, S.P., M.A.P",
      tugasPokok: [
        "Mengoordinasikan kebijakan pengelolaan sumber daya alam dan lingkungan hidup.",
        "Memfasilitasi urusan pertanian, perkebunan, peternakan, kelautan, dan perikanan.",
        "Mengoordinasikan urusan kehutanan dan pengelolaan lahan.",
        "Menyusun bahan kebijakan pemanfaatan energi dan sumber daya mineral.",
        "Mengoordinasikan pengendalian dampak lingkungan dan pembangunan berkelanjutan.",
      ],
    },
    {
      nama: "Bagian Pengadaan Barang dan Jasa",
      kepala: "I Dewa Gede Sudirawan, S.IP., M.Si",
      tugasPokok: [
        "Mengelola dan mengoordinasikan proses pengadaan barang/jasa pemerintah daerah.",
        "Menyusun standar operasional prosedur pengadaan barang dan jasa.",
        "Memberikan pembinaan dan pendampingan kepada panitia/pejabat pengadaan di seluruh OPD.",
        "Mengelola Layanan Pengadaan Secara Elektronik (LPSE) Kabupaten Badung.",
        "Mengoordinasikan sertifikasi dan kompetensi aparatur pengadaan barang/jasa.",
      ],
    },
  ],
  opdKoordinasi: [
    { nama: "Badan Perencanaan Pembangunan Daerah", singkatan: "Bappeda" },
    { nama: "Dinas Pekerjaan Umum dan Penataan Ruang", singkatan: "DPUPR" },
    { nama: "Dinas Perumahan Rakyat dan Kawasan Permukiman", singkatan: "Disperkimta" },
    { nama: "Dinas Perhubungan", singkatan: "Dishub" },
    { nama: "Dinas Pertanian dan Pangan", singkatan: "Distanpangan" },
    { nama: "Dinas Perikanan", singkatan: "Diskan" },
    { nama: "Dinas Koperasi, UKM, Perindustrian dan Perdagangan", singkatan: "Diskopdag" },
    { nama: "Dinas Pariwisata", singkatan: "Disparda" },
    { nama: "Dinas Lingkungan Hidup dan Kebersihan", singkatan: "DLHK" },
    { nama: "Dinas Penanaman Modal dan PTSP", singkatan: "DPMPTSP" },
    { nama: "Badan Penelitian dan Pengembangan", singkatan: "Balitbang" },
    { nama: "BUMD Kabupaten Badung" },
  ],
  dasarHukum: [
    "Peraturan Daerah Kabupaten Badung Nomor 20 Tahun 2016 tentang Pembentukan dan Susunan Perangkat Daerah Kabupaten Badung.",
    "Peraturan Bupati Badung Nomor 33 Tahun 2021 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi, serta Tata Kerja Perangkat Daerah Kabupaten Badung.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Sekretariat Daerah Kabupaten Badung.",
    "Peraturan Presiden Nomor 16 Tahun 2018 tentang Pengadaan Barang/Jasa Pemerintah sebagaimana telah diubah dengan Perpres Nomor 12 Tahun 2021.",
    "Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah.",
  ],
  prevAsisten: {
    label: "Asisten Pemerintahan & Kesra",
    href: "/organisasi/asisten-1",
  },
  nextAsisten: {
    label: "Asisten Administrasi Umum",
    href: "/organisasi/asisten-3",
  },
  programPrioritas: [
    { judul: "Percepatan Pembangunan Infrastruktur dan Konektivitas Wilayah", deskripsi: "Koordinasi percepatan pembangunan infrastruktur jalan, jembatan, dan konektivitas wilayah untuk mendukung pertumbuhan ekonomi Badung." },
    { judul: "Peningkatan Daya Saing Pariwisata dan Ekonomi Kreatif", deskripsi: "Koordinasi pengembangan pariwisata berkelanjutan dan penguatan ekonomi kreatif berbasis kearifan lokal Bali." },
    { judul: "Pengelolaan Pengadaan Barang/Jasa Transparan dan Akuntabel", deskripsi: "Penguatan tata kelola LPSE dan sistem pengadaan barang/jasa yang transparan, akuntabel, dan berbasis teknologi." },
    { judul: "Pengembangan Investasi dan Kemudahan Berusaha (OSS)", deskripsi: "Fasilitasi kemudahan berusaha melalui sistem OSS dan pengembangan iklim investasi yang kondusif di Kabupaten Badung." },
  ],
  profilPejabat: {
    periode: "2024 – sekarang",
  },
};

export default function Asisten2Page() {
  return <AsistenDetailPage data={data} />;
}
