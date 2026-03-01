import AsistenDetailPage, { type AsistenData } from "@/components/organisasi/AsistenDetailPage";

const data: AsistenData = {
  nomor: 3,
  nama: "Asisten Administrasi Umum",
  namaSingkat: "Asisten Administrasi Umum",
  pejabat: "Dr. I Wayan Wijana, S.Sos., M.Si.",
  warna: "purple",
  icon: "Settings",
  deskripsi:
    "Asisten Administrasi Umum membantu Sekretaris Daerah dalam pelaksanaan kebijakan, penyusunan kebijakan daerah, dan pengoordinasian penyusunan kebijakan daerah di bidang organisasi, umum, protokol, serta administrasi keuangan dan kepegawaian Sekretariat Daerah. Asisten ini berperan penting dalam menjamin kelancaran tata kelola internal organisasi pemerintah daerah.",
  tugasPokok: [
    "Membantu Sekretaris Daerah dalam penyusunan kebijakan daerah di bidang organisasi dan tatalaksana.",
    "Mengoordinasikan penyelenggaraan administrasi umum, kerumahtanggaan, dan perlengkapan Setda.",
    "Mengoordinasikan perencanaan dan pengelolaan keuangan Sekretariat Daerah.",
    "Mengoordinasikan administrasi kepegawaian di lingkungan Sekretariat Daerah.",
    "Mengoordinasikan pembinaan dan penataan organisasi perangkat daerah.",
    "Melaksanakan tugas kedinasan lain yang diberikan oleh Sekretaris Daerah sesuai bidang tugasnya.",
  ],
  fungsi: [
    "Pengoordinasian penyusunan kebijakan organisasi, tata laksana, dan reformasi birokrasi.",
    "Pengoordinasian analisis dan evaluasi jabatan serta beban kerja perangkat daerah.",
    "Penyelenggaraan administrasi umum meliputi ketatausahaan, kearsipan, dan kerumahtanggaan Setda.",
    "Pengelolaan perlengkapan, aset, dan barang milik daerah di lingkungan Setda.",
    "Penyelenggaraan administrasi keuangan dan perencanaan program Sekretariat Daerah.",
    "Pengelolaan administrasi kepegawaian ASN di lingkungan Sekretariat Daerah.",
    "Pengoordinasian kerja sama daerah dengan instansi pemerintah dan non-pemerintah.",
    "Penyelenggaraan layanan komunikasi dan informasi publik Setda.",
  ],
  bagian: [
    {
      nama: "Bagian Organisasi",
      kepala: "Plt. Agus Ari Brata, SE, M.Si",
      tugasPokok: [
        "Menyusun kebijakan kelembagaan dan penataan organisasi perangkat daerah.",
        "Melakukan analisis jabatan, analisis beban kerja, dan evaluasi jabatan.",
        "Menyusun tata laksana, standar operasional prosedur (SOP), dan standar pelayanan.",
        "Mengkoordinasikan pelaksanaan reformasi birokrasi dan peningkatan kapasitas organisasi.",
        "Menyusun laporan kinerja dan akuntabilitas kinerja organisasi pemerintah daerah.",
      ],
    },
    {
      nama: "Bagian Kerja Sama",
      kepala: "Ida Ayu Yutri Indahgustari, SE., MM",
      tugasPokok: [
        "Memfasilitasi dan mengoordinasikan kerja sama daerah dengan pemerintah pusat, daerah lain, dan pihak ketiga.",
        "Menyusun perjanjian kerja sama dan nota kesepahaman (MoU) daerah.",
        "Memantau dan mengevaluasi pelaksanaan kerja sama yang telah disepakati.",
        "Memfasilitasi kerja sama internasional dan sister city Kabupaten Badung.",
        "Mengelola dokumentasi dan pelaporan kerja sama daerah.",
      ],
    },
    {
      nama: "Bagian Umum",
      kepala: "I Nyoman Artaka, S.H., MAP",
      tugasPokok: [
        "Menyelenggarakan administrasi umum, surat-menyurat, dan kearsipan Sekretariat Daerah.",
        "Mengelola kerumahtanggaan, kebersihan, dan pemeliharaan gedung/aset Setda.",
        "Mengelola pengadaan dan distribusi perlengkapan kantor Sekretariat Daerah.",
        "Mengelola kendaraan dinas dan transportasi pimpinan daerah.",
        "Mengoordinasikan administrasi kepegawaian ASN di lingkungan Sekretariat Daerah.",
      ],
    },
    {
      nama: "Bagian Perencanaan dan Keuangan",
      kepala: "A.A. Gede Rahmadi, SH",
      tugasPokok: [
        "Menyusun rencana program, kegiatan, dan anggaran Sekretariat Daerah.",
        "Mengelola dan menatausahakan keuangan Sekretariat Daerah.",
        "Menyusun laporan keuangan dan laporan kinerja Sekretariat Daerah.",
        "Mengoordinasikan perencanaan dan penganggaran seluruh Bagian di Setda.",
        "Melakukan verifikasi dan pengendalian atas pelaksanaan anggaran Setda.",
      ],
    },
  ],
  opdKoordinasi: [
    { nama: "Badan Kepegawaian dan Pengembangan SDM", singkatan: "BKPSDM" },
    { nama: "Badan Pengelola Keuangan dan Aset Daerah", singkatan: "BPKAD" },
    { nama: "Badan Pendapatan Daerah (Pasedahan Agung)", singkatan: "Bapenda" },
    { nama: "Dinas Komunikasi dan Informatika", singkatan: "Diskominfo" },
    { nama: "Dinas Kearsipan dan Perpustakaan", singkatan: "Dikarspus" },
    { nama: "Sekretariat DPRD Kabupaten Badung" },
    { nama: "Badan Layanan Pengadaan Daerah", singkatan: "BLPD" },
  ],
  dasarHukum: [
    "Peraturan Daerah Kabupaten Badung Nomor 20 Tahun 2016 tentang Pembentukan dan Susunan Perangkat Daerah Kabupaten Badung.",
    "Peraturan Bupati Badung Nomor 33 Tahun 2021 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi, serta Tata Kerja Perangkat Daerah Kabupaten Badung.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Sekretariat Daerah Kabupaten Badung.",
    "Peraturan Pemerintah Nomor 18 Tahun 2016 tentang Perangkat Daerah.",
    "Permenpan-RB Nomor 20 Tahun 2018 tentang Pedoman Evaluasi Kelembagaan Instansi Pemerintah.",
    "Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah.",
  ],
  prevAsisten: {
    label: "Asisten Perekonomian & Pembangunan",
    href: "/organisasi/asisten-2",
  },
  programPrioritas: [
    { judul: "Reformasi Birokrasi dan Peningkatan Kapasitas Organisasi", deskripsi: "Koordinasi pelaksanaan reformasi birokrasi, penataan kelembagaan, dan peningkatan kapasitas organisasi pemerintah daerah Kabupaten Badung." },
    { judul: "Pengelolaan Keuangan Daerah yang Transparan dan Akuntabel", deskripsi: "Penguatan sistem pengelolaan keuangan daerah yang transparan, akuntabel, dan berorientasi pada hasil (performance-based budgeting)." },
    { judul: "Pengembangan SDM Aparatur melalui Pendidikan dan Pelatihan", deskripsi: "Peningkatan kompetensi dan profesionalisme ASN di lingkungan Setda melalui program diklat, bimtek, dan pengembangan karir." },
    { judul: "Digitalisasi Layanan Administrasi Setda", deskripsi: "Transformasi digital tata kelola internal Sekretariat Daerah melalui sistem informasi manajemen dan layanan berbasis elektronik." },
  ],
  profilPejabat: {
    periode: "2024 – sekarang",
  },
};

export default function Asisten3Page() {
  return <AsistenDetailPage data={data} />;
}
