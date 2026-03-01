import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontak Kami",
  description: "Informasi kontak dan alamat Sekretariat Daerah Kabupaten Badung. Hubungi kami untuk informasi lebih lanjut.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
