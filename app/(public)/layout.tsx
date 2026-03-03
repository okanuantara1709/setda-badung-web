import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AccessibilityProvider from "@/components/accessibility/AccessibilityProvider";
import AccessibilityWidget from "@/components/accessibility/AccessibilityWidget";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccessibilityProvider>
      <a href="#main-content" className="skip-to-content">
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <AccessibilityWidget />
    </AccessibilityProvider>
  );
}
