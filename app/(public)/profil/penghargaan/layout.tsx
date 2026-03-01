import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Penghargaan",
  description: "Koleksi penghargaan dan prestasi yang diraih Sekretariat Daerah Kabupaten Badung dari tingkat nasional hingga daerah.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
