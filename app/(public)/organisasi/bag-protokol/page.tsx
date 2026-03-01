import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Protokol & Komunikasi Pimpinan",
  namaSingkat: "Protokol & Komupim",
  slug: "bag-protokol",
  kepala: "Made Suardita, S.STP",
  foto: null,
  asisten: { nomor: 1, nama: "Asisten Pemerintahan & Kesra", href: "/organisasi/asisten-1" },
  icon: "Radio",
  deskripsi:
    "Bagian Protokol dan Komunikasi Pimpinan mempunyai tugas membantu Asisten Pemerintahan dan Kesejahteraan Rakyat dalam penyelenggaraan keprotokolan, peliputan kegiatan pimpinan, pengelolaan komunikasi publik, serta pengelolaan media informasi dan publikasi resmi Pemerintah Kabupaten Badung.",
  tugasPokok: [
    "Menyelenggarakan layanan keprotokolan dalam setiap acara resmi pemerintah daerah.",
    "Mengatur peliputan dan pendokumentasian kegiatan Bupati, Wakil Bupati, dan Sekretaris Daerah.",
    "Mengelola komunikasi publik dan publikasi informasi pemerintah daerah.",
    "Mengelola media sosial resmi dan portal komunikasi Pemerintah Kabupaten Badung.",
    "Menyusun dan menyebarluaskan siaran pers dan materi publikasi resmi.",
    "Menyelenggarakan administrasi perjalanan dinas pimpinan.",
  ],
  fungsi: [
    "Penyelenggaraan keprotokolan dan tata acara resmi pemerintah daerah.",
    "Peliputan, dokumentasi, dan pengarsipan kegiatan pimpinan daerah.",
    "Pengelolaan hubungan media dan penerbitan siaran pers resmi.",
    "Pengelolaan media sosial, website resmi, dan saluran komunikasi publik Setda.",
    "Penyusunan materi komunikasi dan publikasi pemerintah daerah.",
    "Pelayanan administrasi perjalanan dinas dan penginapan pimpinan.",
  ],
  subbagian: [
    {
      nama: "Subbagian Protokol & Acara Resmi",
      tugasPokok: [
        "Menyiapkan dan melaksanakan tata upacara dan protokol acara resmi pemerintah daerah.",
        "Mengatur penyambutan dan pelayanan tamu resmi Bupati dan pimpinan daerah.",
        "Mengoordinasikan tata tempat dan tata penghormatan dalam setiap acara kenegaraan.",
        "Menyelenggarakan administrasi perjalanan dinas pimpinan daerah.",
      ],
    },
    {
      nama: "Subbagian Komunikasi & Publikasi",
      tugasPokok: [
        "Menyusun dan menyebarluaskan siaran pers dan informasi resmi pemerintah daerah.",
        "Mengelola media sosial resmi Sekretariat Daerah Kabupaten Badung.",
        "Memfasilitasi hubungan media (media relations) dengan pers dan media massa.",
        "Menyiapkan materi komunikasi publik untuk berbagai saluran informasi resmi.",
      ],
    },
    {
      nama: "Subbagian Dokumentasi & Media",
      tugasPokok: [
        "Melaksanakan peliputan foto dan video kegiatan resmi Bupati dan pimpinan daerah.",
        "Mengarsipkan dan mengelola dokumentasi kegiatan pimpinan secara sistematis.",
        "Mengelola konten visual dan audiovisual untuk publikasi pemerintah daerah.",
        "Menyiapkan bahan dokumentasi untuk keperluan pelaporan dan kehumasan.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Peliputan Kegiatan Bupati & Pimpinan", deskripsi: "Peliputan dan pendokumentasian seluruh kegiatan resmi Bupati, Wakil Bupati, dan Sekretaris Daerah Kabupaten Badung untuk keperluan arsip dan publikasi." },
    { judul: "Pengelolaan Media Sosial Resmi Setda", deskripsi: "Pengelolaan akun media sosial resmi Sekretariat Daerah Kabupaten Badung sebagai sarana komunikasi publik yang aktif dan informatif." },
    { judul: "Siaran Pers & Publikasi Resmi", deskripsi: "Penerbitan siaran pers dan materi publikasi resmi pemerintah daerah secara rutin untuk menjaga transparansi dan keterbukaan informasi publik." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik.",
    "Peraturan Pemerintah Nomor 62 Tahun 1990 tentang Ketentuan Keprotokolan.",
    "Undang-Undang Nomor 9 Tahun 2010 tentang Keprotokolan.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Kesejahteraan Rakyat", href: "/organisasi/bag-kesra" },
};

export default function BagProtokolPage() {
  return <BagianDetailPage data={data} />;
}
