import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Organisasi",
  namaSingkat: "Organisasi",
  slug: "bag-organisasi",
  kepala: "Plt. Agus Ari Brata, SE, M.Si",
  foto: null,
  asisten: { nomor: 3, nama: "Asisten Administrasi Umum", href: "/organisasi/asisten-3" },
  icon: "Settings",
  deskripsi:
    "Bagian Organisasi mempunyai tugas membantu Asisten Administrasi Umum dalam penyelenggaraan penataan kelembagaan, ketatalaksanaan, dan reformasi birokrasi di lingkungan Pemerintah Kabupaten Badung, termasuk penyusunan SAKIP, evaluasi organisasi perangkat daerah, serta penyusunan standar operasional prosedur.",
  tugasPokok: [
    "Melaksanakan penataan kelembagaan dan evaluasi organisasi perangkat daerah.",
    "Menyusun dan mengevaluasi Standar Operasional Prosedur (SOP) dan Standar Pelayanan.",
    "Mengkoordinasikan pelaksanaan Reformasi Birokrasi di lingkungan Pemerintah Kabupaten Badung.",
    "Menyusun dan mengevaluasi Sistem Akuntabilitas Kinerja Instansi Pemerintah (SAKIP).",
    "Melaksanakan analisis jabatan dan evaluasi jabatan di lingkungan Pemerintah Daerah.",
    "Mengoordinasikan peningkatan kapasitas kelembagaan dan tata laksana pemerintahan.",
  ],
  fungsi: [
    "Penataan dan evaluasi kelembagaan organisasi perangkat daerah Kabupaten Badung.",
    "Penyusunan dan evaluasi Standar Operasional Prosedur serta Standar Pelayanan.",
    "Koordinasi pelaksanaan Reformasi Birokrasi dan akuntabilitas kinerja instansi pemerintah.",
    "Penyusunan SAKIP dan laporan kinerja pemerintah daerah.",
    "Pelaksanaan analisis jabatan, evaluasi jabatan, dan beban kerja.",
    "Pelayanan administrasi teknis di bidang organisasi dan ketatalaksanaan.",
  ],
  subbagian: [
    {
      nama: "Subbagian Kelembagaan & Penataan Organisasi",
      tugasPokok: [
        "Menyiapkan bahan penataan dan evaluasi kelembagaan organisasi perangkat daerah.",
        "Melaksanakan analisis jabatan dan evaluasi jabatan di lingkungan Pemkab Badung.",
        "Menyiapkan bahan rekomendasi pembentukan, perubahan, dan penghapusan OPD.",
        "Mengoordinasikan perhitungan dan evaluasi beban kerja aparatur daerah.",
      ],
    },
    {
      nama: "Subbagian Tata Laksana & SOP",
      tugasPokok: [
        "Menyusun, mengevaluasi, dan mendokumentasikan Standar Operasional Prosedur (SOP).",
        "Memfasilitasi penyusunan Standar Pelayanan di seluruh unit pelayanan publik.",
        "Mengoordinasikan penerapan sistem manajemen mutu dan inovasi pelayanan publik.",
        "Melaksanakan evaluasi ketatalaksanaan dan proses bisnis pemerintahan daerah.",
      ],
    },
    {
      nama: "Subbagian Reformasi Birokrasi & Akuntabilitas",
      tugasPokok: [
        "Mengoordinasikan pelaksanaan dan evaluasi Reformasi Birokrasi Kabupaten Badung.",
        "Menyusun dan mengevaluasi dokumen SAKIP (Renstra, RKT, PK, LKjIP).",
        "Memfasilitasi penilaian mandiri pelaksanaan Reformasi Birokrasi (PMPRB).",
        "Menyiapkan bahan tindak lanjut hasil evaluasi akuntabilitas kinerja dari Kemenpan-RB.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Penyusunan SAKIP Kabupaten Badung", deskripsi: "Koordinasi dan fasilitasi penyusunan dokumen Sistem Akuntabilitas Kinerja Instansi Pemerintah (SAKIP) mulai dari Renstra hingga LKjIP untuk meningkatkan nilai akuntabilitas kinerja Pemkab Badung." },
    { judul: "Evaluasi Kelembagaan OPD", deskripsi: "Evaluasi berkala terhadap efektivitas dan efisiensi struktur organisasi perangkat daerah di lingkungan Pemerintah Kabupaten Badung sebagai dasar penataan organisasi yang tepat fungsi dan tepat ukuran." },
    { judul: "Penyusunan SOP dan Standar Pelayanan", deskripsi: "Fasilitasi penyusunan dan evaluasi Standar Operasional Prosedur serta Standar Pelayanan di seluruh unit kerja untuk meningkatkan kualitas dan konsistensi layanan publik." },
  ],
  dasarHukum: [
    "Peraturan Presiden Nomor 29 Tahun 2014 tentang Sistem Akuntabilitas Kinerja Instansi Pemerintah.",
    "Peraturan Menteri Pendayagunaan Aparatur Negara Nomor 20 Tahun 2018 tentang Pedoman Evaluasi Kelembagaan.",
    "Peraturan Menteri Pendayagunaan Aparatur Negara Nomor 35 Tahun 2012 tentang Pedoman Penyusunan SOP.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  nextBagian: { label: "Bagian Kerja Sama", href: "/organisasi/bag-kerjasama" },
};

export default function BagOrganisasiPage() {
  return <BagianDetailPage data={data} />;
}
