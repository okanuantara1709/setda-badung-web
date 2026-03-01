import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Umum",
  namaSingkat: "Umum",
  slug: "bag-umum",
  kepala: "I Nyoman Artaka, S.H., MAP",
  foto: null,
  asisten: { nomor: 3, nama: "Asisten Administrasi Umum", href: "/organisasi/asisten-3" },
  icon: "Briefcase",
  deskripsi:
    "Bagian Umum mempunyai tugas membantu Asisten Administrasi Umum dalam penyelenggaraan urusan tata usaha dan kepegawaian Sekretariat Daerah, pengelolaan rumah tangga, perlengkapan, kendaraan dinas, dan aset di lingkungan Sekretariat Daerah Kabupaten Badung.",
  tugasPokok: [
    "Menyelenggarakan urusan tata usaha dan kepegawaian Sekretariat Daerah.",
    "Mengelola kerumahtanggaan dan perlengkapan Sekretariat Daerah Kabupaten Badung.",
    "Mengelola kendaraan dinas dan aset di lingkungan Sekretariat Daerah.",
    "Mengelola arsip dan dokumentasi administrasi Sekretariat Daerah.",
    "Memelihara dan merawat gedung serta sarana prasarana Mangupraja Mandala.",
    "Melaksanakan pengadaan alat tulis kantor dan perlengkapan operasional Setda.",
  ],
  fungsi: [
    "Penyelenggaraan tata usaha, surat-menyurat, dan kepegawaian Sekretariat Daerah.",
    "Pengelolaan kerumahtanggaan, konsumsi, dan kebersihan lingkungan Setda.",
    "Pengadaan, pengelolaan, dan pemeliharaan perlengkapan dan aset Setda.",
    "Pengelolaan kendaraan dinas dan transportasi pimpinan Setda.",
    "Pemeliharaan gedung dan sarana prasarana Mangupraja Mandala.",
    "Pengelolaan arsip dan dokumentasi administrasi Sekretariat Daerah.",
  ],
  subbagian: [
    {
      nama: "Subbagian Tata Usaha & Kepegawaian Setda",
      tugasPokok: [
        "Menyelenggarakan pengelolaan surat masuk dan surat keluar Sekretariat Daerah.",
        "Mengelola administrasi kepegawaian aparatur Sekretariat Daerah.",
        "Mengelola dan memelihara arsip serta dokumentasi administrasi Setda.",
        "Memfasilitasi kebutuhan administrasi dan perkantoran Sekretariat Daerah.",
      ],
    },
    {
      nama: "Subbagian Rumah Tangga & Perlengkapan",
      tugasPokok: [
        "Menyelenggarakan pengelolaan kerumahtanggaan Sekretariat Daerah Kabupaten Badung.",
        "Melaksanakan pengadaan alat tulis kantor dan perlengkapan operasional Setda.",
        "Mengelola kebutuhan konsumsi dan akomodasi rapat-rapat dinas Setda.",
        "Memelihara kebersihan dan keindahan lingkungan kantor Mangupraja Mandala.",
      ],
    },
    {
      nama: "Subbagian Kendaraan & Aset",
      tugasPokok: [
        "Mengelola kendaraan dinas operasional dan representasi di lingkungan Setda.",
        "Merawat dan memelihara gedung serta sarana prasarana Mangupraja Mandala.",
        "Menginventarisasi dan mengelola aset barang milik daerah di lingkungan Setda.",
        "Mengusulkan penghapusan dan pemindahtanganan aset Setda sesuai ketentuan.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Pengelolaan Arsip Setda", deskripsi: "Pengelolaan dan penataan arsip Sekretariat Daerah Kabupaten Badung secara sistematis dan berbasis digital untuk mendukung tertib administrasi dan kemudahan akses informasi pemerintahan." },
    { judul: "Pengadaan ATK & Perlengkapan", deskripsi: "Pengelolaan pengadaan alat tulis kantor dan perlengkapan operasional untuk mendukung kelancaran pelaksanaan tugas seluruh bagian di Sekretariat Daerah Kabupaten Badung." },
    { judul: "Pemeliharaan Gedung Mangupraja Mandala", deskripsi: "Program pemeliharaan rutin dan perawatan gedung Mangupraja Mandala beserta sarana prasarana pendukungnya agar selalu representatif sebagai pusat pemerintahan Kabupaten Badung." },
  ],
  dasarHukum: [
    "Peraturan Pemerintah Nomor 27 Tahun 2014 tentang Pengelolaan Barang Milik Negara/Daerah.",
    "Peraturan Menteri Dalam Negeri Nomor 19 Tahun 2016 tentang Pedoman Pengelolaan BMD.",
    "Peraturan Menteri Dalam Negeri Nomor 78 Tahun 2012 tentang Tata Kearsipan di Lingkungan Kemendagri.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Kerja Sama", href: "/organisasi/bag-kerjasama" },
  nextBagian: { label: "Bagian Perencanaan & Keuangan", href: "/organisasi/bag-renkeu" },
};

export default function BagUmumPage() {
  return <BagianDetailPage data={data} />;
}
