import BagianDetailPage, { type BagianData } from "@/components/organisasi/BagianDetailPage";

const data: BagianData = {
  nama: "Bagian Sumber Daya Alam",
  namaSingkat: "Sumber Daya Alam",
  slug: "bag-sda",
  kepala: "I Made Adi Adnyana, S.P., M.A.P",
  foto: null,
  asisten: { nomor: 2, nama: "Asisten Perekonomian & Pembangunan", href: "/organisasi/asisten-2" },
  icon: "Globe",
  deskripsi:
    "Bagian Sumber Daya Alam mempunyai tugas membantu Asisten Perekonomian dan Pembangunan dalam penyelenggaraan koordinasi dan evaluasi kebijakan di bidang pertanian, peternakan, perikanan, lingkungan hidup, kehutanan, serta pengelolaan energi dan sumber daya alam mineral di Kabupaten Badung.",
  tugasPokok: [
    "Mengoordinasikan kebijakan di bidang pertanian, peternakan, dan perikanan daerah.",
    "Mengoordinasikan program lingkungan hidup dan kehutanan di Kabupaten Badung.",
    "Memfasilitasi pengembangan energi terbarukan dan pengelolaan sumber daya mineral.",
    "Mengoordinasikan program ketahanan pangan dan perlindungan lahan pertanian.",
    "Memantau dan mengevaluasi pelaksanaan program SDA lintas perangkat daerah.",
    "Menyiapkan bahan kebijakan pengendalian alih fungsi lahan pertanian.",
  ],
  fungsi: [
    "Penyiapan bahan koordinasi kebijakan pertanian, peternakan, dan perikanan daerah.",
    "Pengoordinasian program perlindungan lingkungan hidup dan kehutanan.",
    "Fasilitasi pengembangan energi terbarukan dan pengelolaan sumber daya mineral.",
    "Koordinasi program ketahanan pangan dan pengendalian alih fungsi lahan pertanian.",
    "Evaluasi pelaksanaan program sumber daya alam lintas OPD.",
    "Pelayanan administrasi teknis di bidang sumber daya alam.",
  ],
  subbagian: [
    {
      nama: "Subbagian Pertanian, Peternakan & Perikanan",
      tugasPokok: [
        "Mengoordinasikan program pembangunan pertanian tanaman pangan dan hortikultura.",
        "Memfasilitasi pengembangan peternakan dan kesehatan hewan di Kabupaten Badung.",
        "Mengoordinasikan program pengembangan perikanan darat dan budidaya laut.",
        "Menyiapkan bahan kebijakan perlindungan dan pemberdayaan petani daerah.",
      ],
    },
    {
      nama: "Subbagian Lingkungan Hidup & Kehutanan",
      tugasPokok: [
        "Mengoordinasikan program perlindungan dan pengelolaan lingkungan hidup daerah.",
        "Memfasilitasi kebijakan pengelolaan hutan dan kawasan lindung di Kabupaten Badung.",
        "Menyiapkan bahan pengendalian pencemaran dan kerusakan lingkungan.",
        "Mengoordinasikan program penghijauan dan pemulihan ekosistem daerah.",
      ],
    },
    {
      nama: "Subbagian Energi & SDA Mineral",
      tugasPokok: [
        "Memfasilitasi pengembangan dan pemanfaatan energi terbarukan di Kabupaten Badung.",
        "Mengoordinasikan kebijakan pengelolaan sumber daya alam mineral dan tambang.",
        "Menyiapkan bahan evaluasi program energi dan sumber daya mineral daerah.",
        "Mengoordinasikan program efisiensi energi dan elektrifikasi di wilayah Kabupaten Badung.",
      ],
    },
  ],
  programUnggulan: [
    { judul: "Koordinasi Ketahanan Pangan", deskripsi: "Program koordinasi lintas OPD untuk memastikan ketersediaan, keterjangkauan, dan keamanan pangan bagi seluruh masyarakat Kabupaten Badung." },
    { judul: "Pengendalian Alih Fungsi Lahan Pertanian", deskripsi: "Program pengendalian alih fungsi lahan pertanian produktif melalui koordinasi kebijakan tata ruang dan pertanian guna menjaga keberlanjutan sektor pertanian Kabupaten Badung." },
    { judul: "Pengembangan Energi Terbarukan", deskripsi: "Fasilitasi dan koordinasi pengembangan energi terbarukan di Kabupaten Badung sebagai upaya menuju kemandirian energi daerah yang ramah lingkungan." },
  ],
  dasarHukum: [
    "Undang-Undang Nomor 41 Tahun 1999 tentang Kehutanan.",
    "Undang-Undang Nomor 32 Tahun 2009 tentang Perlindungan dan Pengelolaan Lingkungan Hidup.",
    "Undang-Undang Nomor 19 Tahun 2013 tentang Perlindungan dan Pemberdayaan Petani.",
    "Peraturan Bupati Badung Nomor 17 Tahun 2024 tentang Susunan Organisasi dan Tata Kerja Setda Kabupaten Badung.",
  ],
  prevBagian: { label: "Bagian Administrasi Pembangunan", href: "/organisasi/bag-admpem" },
  nextBagian: { label: "Bagian Pengadaan Barang & Jasa", href: "/organisasi/bag-pbj" },
};

export default function BagSdaPage() {
  return <BagianDetailPage data={data} />;
}
