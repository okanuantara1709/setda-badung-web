import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sekretariat Daerah Kabupaten Badung",
    short_name: "Setda Badung",
    description: "Website Resmi Sekretariat Daerah Kabupaten Badung",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f5f0",
    theme_color: "#1e3a5f",
    icons: [
      {
        src: "/favicon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/logo-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logo-badung.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
