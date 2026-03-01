import type { Metadata } from "next";
import Image from "next/image";
import { Target, TrendingUp, Users, Award } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Visi & Misi",
  description: "Visi dan misi Kabupaten Badung 2024-2029: Melanjutkan Kebahagiaan Masyarakat Badung Melalui Pembangunan yang Berlandaskan Tri Hita Karana."
};

export default function VisiMisiPage() {
  const misi = [
    "Memperkokoh kerukunan masyarakat Badung yang harmonis dalam bingkai Negara Kesatuan Republik Indonesia.",
    "Meningkatkan tata kelola pemerintahan yang baik (good governance) dan bersih (clean government) berbasis teknologi informasi dan komunikasi.",
    "Mewujudkan tatanan masyarakat yang tertib hukum dan menghormati hak asasi manusia.",
    "Memantapkan pembangunan kepariwisataan, seni budaya, dan adat istiadat yang berlandaskan kearifan lokal.",
    "Meningkatkan kualitas sumber daya manusia yang beriman, berbudaya, dan berdaya saing.",
    "Memberdayakan perekonomian daerah yang berbasis ekonomi kreatif dan UMKM.",
    "Meningkatkan kebahagiaan masyarakat melalui jaminan sosial yang komprehensif.",
  ];

  const tujuan = [
    { teks: "Meningkatkan kualitas penyelenggaraan pemerintahan daerah", icon: Target },
    { teks: "Meningkatkan koordinasi dan sinkronisasi kebijakan daerah", icon: TrendingUp },
    { teks: "Meningkatkan kualitas pelayanan administrasi pemerintahan", icon: Users },
    { teks: "Meningkatkan kapasitas dan profesionalisme aparatur pemerintah", icon: Award },
  ];

  return (
    <div className="min-h-screen bg-muted">
      <PageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil" },
          { label: "Visi & Misi" },
        ]}
        title="Visi & Misi"
        subtitle="Kabupaten Badung 2024–2029"
        badge="RPJMD 2024–2029"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="relative">
          <div className="flex justify-center mb-[-70px] md:mb-[-100px] relative z-10">
            <div className="w-72 md:w-96">
              <Image
                src="/bupati-wakil.png"
                alt="Bupati I Wayan Adi Arnawa, S.H dan Wakil Bupati Bagus Alit Sucipta, S.H - Kabupaten Badung"
                width={800}
                height={900}
                className="w-full h-auto drop-shadow-xl"
                priority
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white shadow-xl">
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='80' fill='none' stroke='%23d4a23e' stroke-width='1.5'/%3E%3Ccircle cx='100' cy='100' r='60' fill='none' stroke='%23d4a23e' stroke-width='1'/%3E%3Ccircle cx='100' cy='100' r='40' fill='none' stroke='%23d4a23e' stroke-width='0.8'/%3E%3Cpath d='M20 100 Q60 60 100 100 Q140 140 180 100' fill='none' stroke='%23d4a23e' stroke-width='1'/%3E%3Cpath d='M20 100 Q60 140 100 100 Q140 60 180 100' fill='none' stroke='%23d4a23e' stroke-width='1'/%3E%3C/svg%3E")`,
                backgroundRepeat: "repeat",
                backgroundSize: "200px 200px",
              }}
            />
            <div className="absolute top-0 left-0 w-48 h-48 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #d4a23e 0%, transparent 70%)" }} />
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #d4a23e 0%, transparent 70%)" }} />

            <div className="relative px-8 pt-20 md:pt-28 pb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50 mb-6">Visi</p>
              <blockquote>
                <p className="text-xl md:text-2xl lg:text-3xl font-bold italic leading-relaxed text-white">
                  &ldquo;Melanjutkan Kebahagiaan Masyarakat Badung Melalui Pembangunan yang Berlandaskan Tri Hita Karana&rdquo;
                </p>
              </blockquote>
              <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto" />
              <p className="mt-6 text-sm md:text-base text-white/60 leading-relaxed max-w-2xl mx-auto">
                Visi ini mencerminkan komitmen Pemerintah Kabupaten Badung untuk melanjutkan pembangunan yang telah berhasil dicapai, dengan tetap berpijak pada nilai-nilai filosofi Tri Hita Karana — keharmonisan hubungan antara manusia dengan Tuhan, manusia dengan manusia, dan manusia dengan alam.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-border" />
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Misi</p>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="relative">
            <div className="absolute left-5 top-3 bottom-3 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent" />
            <div className="space-y-6">
              {misi.map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="relative flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">{i + 1}</span>
                  </div>
                  <div className="flex-1 bg-white rounded-2xl px-5 py-4 border border-border shadow-sm mt-0.5">
                    <p className="text-sm md:text-base text-foreground leading-relaxed">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-border" />
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tujuan Strategis Setda</p>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {tujuan.map(({ teks, icon: Icon }, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-accent-dark" />
                </div>
                <p className="text-sm md:text-base text-foreground leading-relaxed">{teks}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
