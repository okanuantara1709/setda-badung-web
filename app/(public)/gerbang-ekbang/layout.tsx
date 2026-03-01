import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GERBANG EKBANG — Gerakan Pembangunan Ekonomi Bangkit",
  description: "Program inovasi Asisten Perekonomian dan Pembangunan Sekretariat Daerah Kabupaten Badung untuk mendorong pertumbuhan ekonomi yang berdaya saing dan berkelanjutan.",
};

export default function GerbangEkbangLayout({ children }: { children: React.ReactNode }) {
  return children;
}
