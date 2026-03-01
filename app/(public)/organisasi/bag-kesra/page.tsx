import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Kesejahteraan Rakyat",
  namaSingkat: "Kesejahteraan Rakyat",
  slug: "bag-kesra",
  kepala: "I Putu Sudika, S.Sos",
  foto: null,
  asisten: { nomor: 1, nama: "Asisten Pemerintahan & Kesra", href: "/organisasi/asisten-1" },
  icon: "Users",
  deskripsi:
    "Bagian Kesejahteraan Rakyat mempunyai tugas membantu Asisten Pemerintahan dan Kesejahteraan Rakyat dalam penyusunan kebijakan dan pengoordinasian program di bidang kesejahteraan sosial, keagamaan, pendidikan, kesehatan, keluarga berencana, kepemudaan, olahraga, serta kebudayaan dan adat istiadat yang berlandaskan kearifan lokal Bali.",
  tugasPokok: [
    "Mengoordinasikan urusan kesejahteraan sosial, pemberdayaan masyarakat, dan penanggulangan kemiskinan.",
    "Memfasilitasi penyelenggaraan urusan pendidikan, kesehatan, dan keluarga berencana.",
    "Mengoordinasikan urusan keagamaan, kebudayaan, kepemudaan, dan olahraga.",
    "Mengoordinasikan urusan pemberdayaan perempuan dan perlindungan anak.",
    "Memfasilitasi penyelenggaraan sosial kemasyarakatan dan keagamaan.",
    "Mengoordinasikan penyaluran bantuan sosial dan program perlindungan sosial daerah.",
  ],
  fungsi: [
    "Pengoordinasian program penanggulangan kemiskinan dan pemberdayaan masyarakat.",
    "Fasilitasi penyelenggaraan urusan pendidikan, kesehatan, dan kesejahteraan keluarga.",
    "Pengoordinasian kegiatan keagamaan, khususnya Hindu Bali dan kerukunan umat beragama.",
    "Fasilitasi pembinaan kepemudaan, olahraga, dan pengembangan budaya daerah.",
    "Pengoordinasian program pemberdayaan perempuan, perlindungan anak, dan PKK.",
    "Pengelolaan data dan pelaporan program kesejahteraan rakyat daerah.",
  ],
  subbagian: [
    {
      nama: "Subbagian Kesejahteraan Sosial & Keagamaan",
      tugasPokok: [
        "Menyiapkan bahan koordinasi program penanggulangan kemiskinan dan perlindungan sosial.",
        "Memfasilitasi penyaluran bantuan langsung tunai (BLT) dan program bansos daerah.",
        "Mengoordinasikan kegiatan keagamaan Hindu Bali, termasuk yadnya dan piodalan desa adat.",
        "Memfasilitasi kerukunan umat beragama dan pembinaan lembaga keagamaan.",
      ],
    },
    {
      nama: "Subbagian Pendidikan, Kesehatan & KB",
      tugasPokok: [
        "Mengoordinasikan kebijakan dan program di bidang pendidikan dasar dan menengah.",
        "Memfasilitasi koordinasi layanan kesehatan masyarakat dan rumah sakit daerah.",
        "Mengoordinasikan program keluarga berencana dan kesehatan reproduksi.",
        "Memfasilitasi pemberian beasiswa pendidikan daerah bagi siswa berprestasi dan kurang mampu.",
      ],
    },
    {
      nama: "Subbagian Kepemudaan, Olahraga & Budaya",
      tugasPokok: [
        "Mengoordinasikan pembinaan organisasi kepemudaan dan kegiatan karang taruna.",
        "Memfasilitasi penyelenggaraan event olahraga daerah dan pembinaan atlet.",
        "Mengoordinasikan pelestarian seni, budaya, dan adat istiadat Bali di Kabupaten Badung.",
        "Memfasilitasi kegiatan pemberdayaan perempuan dan perlindungan anak.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Koordinasi BLT dan Program Bansos Daerah", deskripsi: "Koordinasi penyaluran bantuan langsung tunai (BLT) dan berbagai program perlindungan sosial daerah untuk masyarakat miskin dan rentan di Kabupaten Badung." },
    { judul: "Fasilitasi Keagamaan Hindu Bali", deskripsi: "Fasilitasi dan koordinasi kegiatan keagamaan Hindu Bali, pembinaan desa adat, serta penyelenggaraan yadnya dan upacara keagamaan di Kabupaten Badung." },
    { judul: "Beasiswa Pendidikan Daerah", deskripsi: "Program beasiswa pendidikan bagi siswa berprestasi dan kurang mampu sebagai wujud komitmen Pemerintah Kabupaten Badung dalam meningkatkan kualitas SDM." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 11 Tahun 2009 tentang Kesejahteraan Sosial.",
    "Undang-Undang Nomor 35 Tahun 2014 tentang Perlindungan Anak.",
    "Peraturan Daerah Kabupaten Badung Nomor 4 Tahun 2019 tentang Desa Adat.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Hukum", href: "/organisasi/bag-hukum" },
  nextBagian: { label: "Bagian Protokol & Komupim", href: "/organisasi/bag-protokol" },
};

export default function BagKesraPage() {
  return <BagianDetailPage data={data} />;
}
