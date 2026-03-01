import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import BaganOrganisasi from "@/components/profil/BaganOrganisasi";

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description: "Bagan struktur organisasi Sekretariat Daerah Kabupaten Badung yang menggambarkan hierarki dan susunan jabatan dalam institusi."
};

export default function StrukturOrganisasiPage() {
  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil" },
          { label: "Struktur Organisasi" },
        ]}
        title="Struktur Organisasi"
        subtitle="Sekretariat Daerah Kabupaten Badung"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <BaganOrganisasi />
      </div>
    </div>
  );
}
