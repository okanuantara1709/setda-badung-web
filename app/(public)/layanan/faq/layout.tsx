import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ - Pertanyaan Yang Sering Diajukan",
  description: "Kumpulan pertanyaan dan jawaban yang sering diajukan seputar layanan dan informasi Sekretariat Daerah Kabupaten Badung.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
