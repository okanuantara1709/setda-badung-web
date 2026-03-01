import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client, { schema });

async function seed() {
  console.log("Seeding database...");

  await db.insert(schema.heroSlides).values([
    {
      judul: "Melayani dengan Hati,",
      subtitle: "Membangun Bali yang Bermartabat",
      deskripsi: "Sekretariat Daerah Kabupaten Badung hadir untuk memberikan pelayanan terbaik bagi masyarakat Badung yang maju, mandiri, dan sejahtera.",
      gambar: "/hero-bg-1.jpg",
      ctaLabel: "Lihat Layanan",
      ctaHref: "/layanan",
      urutan: 1,
    },
    {
      judul: "Transparansi & Akuntabilitas",
      subtitle: "Wujud Tata Kelola Pemerintahan yang Baik",
      deskripsi: "Kami berkomitmen untuk menyelenggarakan pemerintahan yang transparan, akuntabel, dan berorientasi pada kepuasan masyarakat.",
      gambar: "/hero-bg-2.jpg",
      ctaLabel: "Informasi Publik",
      ctaHref: "/ppid",
      urutan: 2,
    },
    {
      judul: "Badung yang Harmonis",
      subtitle: "Berlandaskan Tri Hita Karana",
      deskripsi: "Membangun keharmonisan antara manusia, alam, dan Tuhan sebagai fondasi pembangunan Kabupaten Badung yang berkelanjutan.",
      gambar: "/hero-bg-3.jpg",
      ctaLabel: "Profil Setda",
      ctaHref: "/profil/tentang",
      urutan: 3,
    },
  ]).onConflictDoNothing();

  await db.insert(schema.posts).values([
    {
      judul: "Bupati Badung Lantik Pejabat Struktural di Lingkungan Pemkab Badung",
      slug: "bupati-badung-lantik-pejabat-struktural",
      ringkasan: "Dalam rangka peningkatan kinerja dan pelayanan publik, Bupati Badung melantik sejumlah pejabat struktural di lingkungan Pemerintah Kabupaten Badung.",
      konten: "<p>Dalam rangka peningkatan kinerja dan pelayanan publik, Bupati Badung melantik sejumlah pejabat struktural di lingkungan Pemerintah Kabupaten Badung.</p><p>Pelantikan dilaksanakan di Gedung Kriya Utama Puspem Badung dan dihadiri oleh seluruh pejabat di lingkungan Pemerintah Kabupaten Badung.</p>",
      gambar: "https://images.unsplash.com/photo-1560439514-4e9645039924?w=600&q=80",
      kategori: "Pemerintahan",
      isPublished: true,
      publishedAt: new Date("2026-02-28"),
    },
    {
      judul: "Setda Badung Gelar Rapat Koordinasi Pengadaan Barang dan Jasa",
      slug: "rakor-pengadaan-barang-jasa",
      ringkasan: "Sekretariat Daerah Kabupaten Badung menyelenggarakan rapat koordinasi pengadaan barang dan jasa untuk meningkatkan transparansi dan akuntabilitas.",
      konten: "<p>Sekretariat Daerah Kabupaten Badung menyelenggarakan rapat koordinasi pengadaan barang dan jasa untuk meningkatkan transparansi dan akuntabilitas dalam pengelolaan keuangan daerah.</p>",
      gambar: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=600&q=80",
      kategori: "Pengadaan",
      isPublished: true,
      publishedAt: new Date("2026-02-26"),
    },
    {
      judul: "Program Peningkatan Kesejahteraan Masyarakat Badung Tahun 2026",
      slug: "program-kesejahteraan-masyarakat-2026",
      ringkasan: "Pemerintah Kabupaten Badung memperkuat program kesejahteraan rakyat melalui berbagai inovasi layanan dan program sosial.",
      konten: "<p>Pemerintah Kabupaten Badung memperkuat program kesejahteraan rakyat melalui berbagai inovasi layanan dan program sosial yang menyentuh masyarakat langsung.</p>",
      gambar: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
      kategori: "Kesra",
      isPublished: true,
      publishedAt: new Date("2026-02-24"),
    },
  ]).onConflictDoNothing();

  await db.insert(schema.pengumuman).values([
    {
      judul: "Penerimaan CPNS Formasi Tahun 2026 di Lingkungan Pemkab Badung",
      slug: "cpns-2026",
      konten: "<p>Pemerintah Kabupaten Badung membuka penerimaan Calon Pegawai Negeri Sipil (CPNS) formasi tahun 2026.</p>",
      tanggal: "2026-02-25",
    },
    {
      judul: "Jadwal Seleksi Pengisian Jabatan Pimpinan Tinggi Pratama",
      slug: "seleksi-jpt-pratama",
      konten: "<p>Pengumuman jadwal seleksi terbuka pengisian Jabatan Pimpinan Tinggi Pratama di lingkungan Pemerintah Kabupaten Badung.</p>",
      tanggal: "2026-02-22",
    },
    {
      judul: "Perubahan Jam Pelayanan Selama Bulan Suci Nyepi 2026",
      slug: "jam-pelayanan-nyepi-2026",
      konten: "<p>Sehubungan dengan Hari Raya Nyepi Tahun Baru Saka 1948, seluruh pelayanan publik di lingkungan Pemerintah Kabupaten Badung akan mengalami penyesuaian jam operasional.</p>",
      tanggal: "2026-02-20",
    },
    {
      judul: "Pengumuman Hasil Evaluasi SAKIP Tahun 2025",
      slug: "hasil-evaluasi-sakip-2025",
      konten: "<p>Kabupaten Badung kembali meraih predikat A dalam evaluasi Sistem Akuntabilitas Kinerja Instansi Pemerintah (SAKIP) tahun 2025.</p>",
      tanggal: "2026-02-18",
    },
  ]).onConflictDoNothing();

  await db.insert(schema.agenda).values([
    {
      judul: "Rapat Koordinasi Penyusunan LKPJ Bupati 2025",
      slug: "rakor-lkpj-bupati-2025",
      deskripsi: "Rapat koordinasi dalam rangka penyusunan Laporan Keterangan Pertanggungjawaban Bupati Badung tahun 2025.",
      tanggal: "2026-03-03",
      waktu: "09.00 WITA",
      lokasi: "Ruang Rapat Setda Badung",
    },
    {
      judul: "Sosialisasi Permendagri Nomor 15 Tahun 2024",
      slug: "sosialisasi-permendagri-15-2024",
      deskripsi: "Sosialisasi Peraturan Menteri Dalam Negeri Nomor 15 Tahun 2024 kepada seluruh OPD di lingkungan Pemkab Badung.",
      tanggal: "2026-03-05",
      waktu: "10.00 WITA",
      lokasi: "Aula Setda Badung",
    },
    {
      judul: "Upacara Peringatan Hari Jadi Kabupaten Badung",
      slug: "upacara-hari-jadi-badung",
      deskripsi: "Upacara peringatan Hari Jadi Kabupaten Badung yang dilaksanakan di Lapangan Puspem Badung.",
      tanggal: "2026-03-10",
      waktu: "08.00 WITA",
      lokasi: "Lapangan Puspem Badung",
    },
  ]).onConflictDoNothing();

  await db.insert(schema.pejabat).values([
    { nama: "Dr. Ir. Ida Bagus Surya Suamba, ST., MT.", jabatan: "Sekretaris Daerah", urutan: 1 },
    { nama: "Ni Luh Suryaniti, S.Sos., M.Si.", jabatan: "Asisten Pemerintahan dan Kesra", urutan: 2 },
    { nama: "Dr. Ir. I Made Agus Aryawan, S.T., M.T.", jabatan: "Asisten Perekonomian dan Pembangunan", urutan: 3 },
    { nama: "Dr. I Wayan Wijana, S.Sos., M.Si.", jabatan: "Asisten Administrasi Umum", urutan: 4 },
  ]).onConflictDoNothing();

  await db.insert(schema.layanan).values([
    { judul: "Pengadaan Barang & Jasa", slug: "pbj", deskripsi: "Informasi dan layanan proses pengadaan barang dan jasa di lingkungan Pemkab Badung.", ikon: "FileText", urutan: 1 },
    { judul: "Layanan Kepegawaian", slug: "kepegawaian", deskripsi: "Administrasi kepegawaian, mutasi, promosi, dan pembinaan aparatur.", ikon: "Users", urutan: 2 },
    { judul: "Tata Pemerintahan", slug: "tata-pemerintahan", deskripsi: "Fasilitasi penyelenggaraan tata pemerintahan dan otonomi daerah.", ikon: "Building2", urutan: 3 },
    { judul: "Produk Hukum", slug: "hukum", deskripsi: "Peraturan daerah, peraturan bupati, dan produk hukum lainnya.", ikon: "ShieldCheck", urutan: 4 },
    { judul: "Informasi Anggaran", slug: "anggaran", deskripsi: "Transparansi informasi APBD, realisasi, dan laporan keuangan daerah.", ikon: "BarChart3", urutan: 5 },
    { judul: "Pengaduan Masyarakat", slug: "pengaduan", deskripsi: "Sampaikan pengaduan, aspirasi, dan masukan untuk perbaikan layanan.", ikon: "MessageSquare", urutan: 6 },
  ]).onConflictDoNothing();

  console.log("Seeding complete!");
  await client.end();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
