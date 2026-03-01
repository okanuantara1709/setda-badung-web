import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pengaduan Masyarakat",
  description: "Sampaikan pengaduan, kritik, dan saran Anda kepada Sekretariat Daerah Kabupaten Badung untuk pelayanan yang lebih baik.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
