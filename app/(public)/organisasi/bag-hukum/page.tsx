import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Hukum",
  namaSingkat: "Hukum",
  slug: "bag-hukum",
  kepala: "A.A. Gde Asteya Yudhya, SH",
  foto: null,
  asisten: { nomor: 1, nama: "Asisten Pemerintahan & Kesra", href: "/organisasi/asisten-1" },
  icon: "Scale",
  deskripsi:
    "Bagian Hukum mempunyai tugas membantu Asisten Pemerintahan dan Kesejahteraan Rakyat dalam penyusunan, pengharmonisasian, dan evaluasi produk hukum daerah, pemberian bantuan hukum kepada aparatur pemerintah, penyelenggaraan penyuluhan hukum, serta pengelolaan dokumentasi dan informasi hukum daerah Kabupaten Badung.",
  tugasPokok: [
    "Menyusun dan mengharmonisasikan peraturan perundang-undangan daerah (Perda, Perbup, SK Bupati).",
    "Memberikan bantuan hukum kepada unsur pemerintah daerah dalam penanganan perkara.",
    "Melakukan penyuluhan dan sosialisasi produk hukum daerah kepada masyarakat.",
    "Mengoordinasikan penanganan perkara dan sengketa hukum yang melibatkan pemerintah daerah.",
    "Mendokumentasikan dan mempublikasikan produk hukum daerah melalui JDIH.",
    "Melakukan pengkajian dan penelaahan terhadap produk hukum daerah.",
  ],
  fungsi: [
    "Penyusunan, pengharmonisasian, dan evaluasi produk hukum daerah.",
    "Pemberian bantuan hukum dan perlindungan hukum kepada ASN dan pemerintah daerah.",
    "Penyelenggaraan penyuluhan dan sosialisasi hukum kepada masyarakat.",
    "Pengelolaan Jaringan Dokumentasi dan Informasi Hukum (JDIH) Kabupaten Badung.",
    "Penelaahan, pengkajian, dan evaluasi peraturan perundang-undangan daerah.",
    "Koordinasi penyelesaian sengketa dan permasalahan hukum pemerintah daerah.",
  ],
  subbagian: [
    {
      nama: "Subbagian Perundang-undangan & Dokumentasi",
      tugasPokok: [
        "Menyiapkan bahan penyusunan Peraturan Daerah dan Peraturan Bupati.",
        "Melakukan harmonisasi dan sinkronisasi produk hukum daerah.",
        "Mengelola Jaringan Dokumentasi dan Informasi Hukum (JDIH) Kabupaten Badung.",
        "Mendokumentasikan dan mempublikasikan seluruh produk hukum daerah.",
      ],
    },
    {
      nama: "Subbagian Bantuan Hukum & HAM",
      tugasPokok: [
        "Memberikan pertimbangan dan pendapat hukum kepada perangkat daerah.",
        "Memberikan bantuan hukum kepada ASN yang menghadapi masalah hukum dalam pelaksanaan tugas.",
        "Memfasilitasi penyelesaian sengketa hukum yang melibatkan pemerintah daerah.",
        "Mengoordinasikan penghormatan, perlindungan, dan pemenuhan hak asasi manusia di daerah.",
      ],
    },
    {
      nama: "Subbagian Penyuluhan & Pengkajian Hukum",
      tugasPokok: [
        "Menyusun program penyuluhan hukum kepada masyarakat dan aparatur.",
        "Melaksanakan sosialisasi produk hukum daerah yang baru ditetapkan.",
        "Melakukan pengkajian dan evaluasi efektivitas pelaksanaan produk hukum daerah.",
        "Menyusun laporan hasil pengkajian hukum sebagai bahan peningkatan regulasi.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Penyusunan Perda dan Perbup", deskripsi: "Program penyusunan, harmonisasi, dan penetapan produk hukum daerah untuk mendukung penyelenggaraan pemerintahan dan pelayanan publik yang efektif." },
    { judul: "Pengelolaan JDIH Kabupaten Badung", deskripsi: "Pengelolaan Jaringan Dokumentasi dan Informasi Hukum (JDIH) Kabupaten Badung sebagai portal akses produk hukum daerah yang terbuka bagi masyarakat." },
    { judul: "Bantuan Hukum untuk ASN", deskripsi: "Pemberian layanan bantuan dan konsultasi hukum bagi ASN di lingkungan Pemerintah Kabupaten Badung dalam melaksanakan tugas kedinasan." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan.",
    "Peraturan Menteri Dalam Negeri Nomor 80 Tahun 2015 tentang Pembentukan Produk Hukum Daerah.",
    "Peraturan Presiden Nomor 33 Tahun 2012 tentang Jaringan Dokumentasi dan Informasi Hukum Nasional.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Tata Pemerintahan", href: "/organisasi/bag-tatapem" },
  nextBagian: { label: "Bagian Kesejahteraan Rakyat", href: "/organisasi/bag-kesra" },
};

export default function BagHukumPage() {
  return <BagianDetailPage data={data} />;
}
