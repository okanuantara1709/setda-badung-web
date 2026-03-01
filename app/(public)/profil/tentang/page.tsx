import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Scale, FileText, Users, MapPin, Phone, Clock } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Tentang Sekretariat Daerah",
  description: "Profil dan tugas pokok fungsi Sekretariat Daerah Kabupaten Badung yang membantu Bupati dalam penyusunan kebijakan dan koordinasi administratif."
};

const tupoksi = [
  { icon: Building2, judul: "Koordinasi Kebijakan", deskripsi: "Mengkoordinasikan penyusunan kebijakan daerah dalam rangka penyelenggaraan urusan pemerintahan yang menjadi kewenangan daerah." },
  { icon: Users, judul: "Koordinasi Pelaksanaan Tugas", deskripsi: "Mengkoordinasikan pelaksanaan tugas satuan kerja perangkat daerah untuk mewujudkan penyelenggaraan pemerintahan yang efektif dan efisien." },
  { icon: FileText, judul: "Pelayanan Administratif", deskripsi: "Menyelenggarakan pelayanan administratif kepada seluruh perangkat daerah dan masyarakat dalam rangka kelancaran penyelenggaraan pemerintahan." },
  { icon: Scale, judul: "Pembinaan ASN", deskripsi: "Melaksanakan pembinaan Aparatur Sipil Negara (ASN) di lingkungan Sekretariat Daerah Kabupaten Badung." },
];

const dasarHukum = [
  "UU No. 23 Tahun 2014 tentang Pemerintahan Daerah",
  "PP No. 18 Tahun 2016 tentang Perangkat Daerah",
  "Perda Badung No. 20 Tahun 2016 tentang Pembentukan Perangkat Daerah",
  "Perda Badung No. 17 Tahun 2022 tentang Perubahan Perangkat Daerah",
  "Perbup Badung No. 33 Tahun 2021 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi",
  "Perbup Badung No. 73 Tahun 2021 tentang Perubahan I atas Perbup No. 33 Tahun 2021",
  "Perbup Badung No. 17 Tahun 2022 tentang Uraian Tugas Setda",
  "Perbup Badung No. 17 Tahun 2024 tentang Perubahan III atas Perbup No. 33 Tahun 2021",
];

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil" },
          { label: "Tentang Setda" },
        ]}
        title="Tentang Sekretariat Daerah"
        subtitle="Kabupaten Badung"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-foreground">Kedudukan dan Fungsi</h2>
            <p className="text-muted-foreground leading-relaxed">
              Sekretariat Daerah Kabupaten Badung merupakan unsur staf Pemerintah Kabupaten Badung yang dipimpin oleh Sekretaris Daerah. Sekretariat Daerah berkedudukan di bawah dan bertanggung jawab kepada Bupati.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Sekretariat Daerah mempunyai tugas membantu Bupati dalam penyusunan kebijakan dan pengoordinasian administratif terhadap pelaksanaan tugas perangkat daerah serta pelayanan administratif.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Dalam melaksanakan tugas tersebut, Sekretariat Daerah menyelenggarakan fungsi pengkoordinasian penyusunan kebijakan daerah, pengkoordinasian pelaksanaan tugas satuan perangkat daerah, pemantauan dan evaluasi pelaksanaan kebijakan daerah, pelayanan administratif dan pembinaan aparatur sipil negara, serta pelaksanaan fungsi lain yang diberikan oleh Bupati.
            </p>
          </div>
          <div className="relative h-72 lg:h-96 rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/bg-organisasi-1.jpg"
              alt="Kantor Setda Badung"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-border" />
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tugas Pokok dan Fungsi</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {tupoksi.map((item) => (
              <div key={item.judul} className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex gap-5 items-start">
                <div className="shrink-0 w-12 h-12 bg-primary-lighter rounded-xl flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1.5">{item.judul}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.deskripsi}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-border" />
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Dasar Hukum</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-border shadow-sm">
            <div className="relative">
              <div className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent" />
              <div className="space-y-5">
                {dasarHukum.map((item, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary border-2 border-white ring-2 ring-primary/20 mt-0.5" />
                    <p className="text-sm text-foreground leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-border" />
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Informasi Kantor</p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="bg-gradient-to-br from-primary-dark via-primary to-primary-dark rounded-2xl p-8 text-white shadow-lg">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-1">Alamat</p>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Pusat Pemerintahan Mangupraja Mandala<br />
                    Jl. Raya Sempidi, Mangupura<br />
                    Mengwi, Badung, Bali 80351
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-1">Telepon</p>
                  <p className="text-sm text-white/80">0361 419888</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-1">Jam Kerja</p>
                  <p className="text-sm text-white/80">Senin – Jumat<br />08.00 – 16.00 WITA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
