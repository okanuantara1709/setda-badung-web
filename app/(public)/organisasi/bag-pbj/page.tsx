import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Pengadaan Barang & Jasa",
  namaSingkat: "Pengadaan Barang & Jasa",
  slug: "bag-pbj",
  kepala: "I Dewa Gede Sudirawan, S.IP., M.Si",
  foto: null,
  asisten: { nomor: 2, nama: "Asisten Perekonomian & Pembangunan", href: "/organisasi/asisten-2" },
  icon: "Briefcase",
  deskripsi:
    "Bagian Pengadaan Barang dan Jasa mempunyai tugas membantu Asisten Perekonomian dan Pembangunan dalam penyelenggaraan pengelolaan pengadaan barang/jasa pemerintah, pembinaan dan advokasi pengadaan, serta pengelolaan Layanan Pengadaan Secara Elektronik (LPSE) di Kabupaten Badung.",
  tugasPokok: [
    "Mengelola dan menyelenggarakan proses pengadaan barang/jasa pemerintah daerah.",
    "Melaksanakan pembinaan dan advokasi kepada pelaku pengadaan barang/jasa.",
    "Mengelola Layanan Pengadaan Secara Elektronik (LPSE) Kabupaten Badung.",
    "Memastikan pelaksanaan pengadaan barang/jasa sesuai ketentuan perundang-undangan.",
    "Memfasilitasi sertifikasi kompetensi pengadaan bagi aparatur pemerintah daerah.",
    "Mengoordinasikan sosialisasi regulasi pengadaan barang/jasa kepada OPD.",
  ],
  fungsi: [
    "Pengelolaan dan penyelenggaraan pengadaan barang/jasa pemerintah daerah.",
    "Pembinaan sumber daya manusia di bidang pengadaan barang/jasa.",
    "Advokasi dan konsultasi hukum pengadaan barang/jasa bagi OPD.",
    "Pengelolaan Layanan Pengadaan Secara Elektronik (LPSE) Kabupaten Badung.",
    "Pemantauan dan evaluasi pelaksanaan pengadaan barang/jasa daerah.",
    "Pelayanan administrasi teknis di bidang pengadaan barang/jasa.",
  ],
  subbagian: [
    {
      nama: "Subbagian Pengelolaan Pengadaan",
      tugasPokok: [
        "Mengelola proses pemilihan penyedia barang/jasa pemerintah daerah secara menyeluruh.",
        "Menyiapkan dokumen pengadaan dan administrasi proses pemilihan penyedia.",
        "Melaksanakan evaluasi penawaran dan penetapan pemenang pengadaan.",
        "Memantau dan mengevaluasi pelaksanaan kontrak pengadaan barang/jasa.",
      ],
    },
    {
      nama: "Subbagian Pembinaan & Advokasi PBJ",
      tugasPokok: [
        "Melaksanakan pembinaan kompetensi pengadaan barang/jasa bagi aparatur daerah.",
        "Memberikan advokasi dan konsultasi hukum kepada OPD terkait pengadaan.",
        "Memfasilitasi proses sertifikasi pengadaan barang/jasa bagi PNS Kabupaten Badung.",
        "Menyelenggarakan sosialisasi regulasi dan kebijakan pengadaan kepada seluruh OPD.",
      ],
    },
    {
      nama: "Subbagian LPSE & e-Procurement",
      tugasPokok: [
        "Mengelola dan memelihara sistem Layanan Pengadaan Secara Elektronik (LPSE) Kabupaten Badung.",
        "Memberikan pelatihan dan dukungan teknis penggunaan sistem e-Procurement.",
        "Mengelola akun dan hak akses pengguna sistem LPSE.",
        "Memastikan keamanan dan keandalan sistem pengadaan elektronik daerah.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Pengelolaan LPSE Badung", deskripsi: "Pengelolaan dan pengembangan Layanan Pengadaan Secara Elektronik (LPSE) Kabupaten Badung sebagai platform pengadaan barang/jasa pemerintah yang transparan, efisien, dan akuntabel." },
    { judul: "Sertifikasi Pengadaan Aparatur", deskripsi: "Program fasilitasi sertifikasi kompetensi pengadaan barang/jasa bagi aparatur sipil negara di lingkungan Pemerintah Kabupaten Badung untuk meningkatkan profesionalisme pengadaan." },
    { judul: "Sosialisasi Perpres 12/2021", deskripsi: "Sosialisasi dan bimbingan teknis Peraturan Presiden Nomor 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah kepada seluruh OPD di lingkungan Pemerintah Kabupaten Badung." },
  ],
  dasarHukum: [
    "Peraturan Presiden Nomor 16 Tahun 2018 tentang Pengadaan Barang/Jasa Pemerintah.",
    "Peraturan Presiden Nomor 12 Tahun 2021 tentang Perubahan atas Perpres No. 16/2018.",
    "Peraturan LKPP Nomor 12 Tahun 2021 tentang Pedoman Pelaksanaan Pengadaan Barang/Jasa.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Sumber Daya Alam", href: "/organisasi/bag-sda" },
};

export default function BagPbjPage() {
  return <BagianDetailPage data={data} />;
}
