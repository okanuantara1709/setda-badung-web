import Hero from "@/components/home/Hero";
import QuickLinks from "@/components/home/QuickLinks";
import StatistikSetda from "@/components/home/StatistikSetda";
import SambutanSekda from "@/components/home/SambutanSekda";
import LayananPublik from "@/components/home/LayananPublik";
import OrganisasiSection from "@/components/home/OrganisasiSection";
import GerbangEkbang from "@/components/home/GerbangEkbang";
import BeritaTerbaru from "@/components/home/BeritaTerbaru";
import AgendaPengumuman from "@/components/home/AgendaPengumuman";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <SambutanSekda />
      <LayananPublik />
      <OrganisasiSection />
      <StatistikSetda />
      <BeritaTerbaru />
      <GerbangEkbang />
      <AgendaPengumuman />
    </>
  );
}
