"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Images } from "lucide-react";

type GaleriItem = {
  id: number;
  judul: string;
  gambar: string;
  kategori: string | null;
  tanggal: string | null;
};

function formatTanggal(tanggal: string | null) {
  if (!tanggal) return "";
  return new Date(tanggal).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function GaleriClient({ items }: { items: GaleriItem[] }) {
  const kategoris = ["Semua", ...Array.from(new Set(items.map((i) => i.kategori).filter(Boolean) as string[]))];

  const [activeKategori, setActiveKategori] = useState("Semua");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = activeKategori === "Semua"
    ? items
    : items.filter((i) => i.kategori === activeKategori);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);

  const prev = useCallback(() => {
    setLightboxIdx((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  }, [filtered.length]);

  const next = useCallback(() => {
    setLightboxIdx((i) => (i !== null ? (i + 1) % filtered.length : null));
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIdx, prev, next]);

  if (!items.length) {
    return (
      <div className="text-center py-24">
        <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-muted-foreground/10 flex items-center justify-center">
          <Images className="w-10 h-10 text-muted-foreground/30" />
        </div>
        <p className="text-muted-foreground font-medium">Belum ada foto galeri.</p>
        <p className="text-sm text-muted-foreground/60 mt-1">Foto kegiatan akan ditampilkan di sini.</p>
      </div>
    );
  }

  const current = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  const thumbnailStart = lightboxIdx !== null ? Math.max(0, lightboxIdx - 2) : 0;
  const thumbnails = filtered.slice(thumbnailStart, thumbnailStart + 5);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-6">
        {kategoris.map((kat) => (
          <button
            key={kat}
            onClick={() => { setActiveKategori(kat); setLightboxIdx(null); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              activeKategori === kat
                ? "bg-primary text-white border-primary"
                : "bg-white text-muted-foreground border-border hover:border-primary hover:text-primary"
            }`}
          >
            {kat}
            {kat !== "Semua" && (
              <span className={`ml-1.5 text-xs ${activeKategori === kat ? "text-white/70" : "text-muted-foreground/60"}`}>
                ({items.filter((i) => i.kategori === kat).length})
              </span>
            )}
            {kat === "Semua" && (
              <span className={`ml-1.5 text-xs ${activeKategori === kat ? "text-white/70" : "text-muted-foreground/60"}`}>
                ({items.length})
              </span>
            )}
          </button>
        ))}
      </div>

      {!filtered.length ? (
        <div className="text-center py-20 text-muted-foreground">Tidak ada foto untuk kategori ini.</div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="group break-inside-avoid bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg hover:border-primary/20 transition-all cursor-pointer"
              onClick={() => openLightbox(idx)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.gambar}
                  alt={item.judul}
                  width={400}
                  height={300}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100 transform">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs font-medium line-clamp-1 drop-shadow">{item.judul}</p>
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-1.5 leading-snug">{item.judul}</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  {item.kategori && (
                    <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/15">
                      {item.kategori}
                    </span>
                  )}
                  {item.tanggal && (
                    <p className="text-xs text-muted-foreground">{formatTanggal(item.tanggal)}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {current && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          onClick={closeLightbox}
        >
          <div className="flex items-center justify-between px-4 py-3 shrink-0">
            <div className="flex items-center gap-3">
              {current.kategori && (
                <span className="px-2.5 py-1 bg-white/10 text-white/80 text-xs rounded-full border border-white/10">
                  {current.kategori}
                </span>
              )}
              <span className="text-white/40 text-sm">{lightboxIdx + 1} / {filtered.length}</span>
            </div>
            <button
              onClick={closeLightbox}
              className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center relative px-12 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {filtered.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/25 rounded-full flex items-center justify-center text-white transition-colors z-10"
                  aria-label="Sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/25 rounded-full flex items-center justify-center text-white transition-colors z-10"
                  aria-label="Berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="relative max-w-4xl w-full flex flex-col items-center gap-4">
              <Image
                src={current.gambar}
                alt={current.judul}
                width={1200}
                height={800}
                className="object-contain w-full max-h-[60vh] rounded-xl shadow-2xl"
                sizes="100vw"
                priority
              />
              <div className="text-center">
                <p className="text-white font-semibold text-sm md:text-base">{current.judul}</p>
                {current.tanggal && (
                  <p className="text-white/50 text-xs mt-1">{formatTanggal(current.tanggal)}</p>
                )}
              </div>
            </div>
          </div>

          {filtered.length > 1 && (
            <div
              className="flex items-center justify-center gap-2 px-4 py-4 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {thumbnails.map((thumb, thumbIdx) => {
                const realIdx = thumbnailStart + thumbIdx;
                return (
                  <button
                    key={thumb.id}
                    onClick={() => setLightboxIdx(realIdx)}
                    className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                      realIdx === lightboxIdx
                        ? "border-white scale-110"
                        : "border-white/20 opacity-50 hover:opacity-80 hover:border-white/50"
                    }`}
                  >
                    <Image
                      src={thumb.gambar}
                      alt={thumb.judul}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </button>
                );
              })}
              {filtered.length > 5 && (
                <span className="text-white/40 text-xs ml-1">+{filtered.length - 5} lainnya</span>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
