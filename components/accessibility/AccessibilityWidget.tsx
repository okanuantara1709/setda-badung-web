"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useAccessibility } from "./AccessibilityProvider";
import {
  Accessibility,
  X,
  Type,
  Contrast,
  Palette,
  BookOpen,
  AlignJustify,
  Link2,
  Zap,
  MousePointer2,
  ScanLine,
  RotateCcw,
  Minus,
  Plus,
  ChevronRight,
} from "lucide-react";

const FEATURES = [
  { key: "contrast" as const, label: "Kontras Tinggi", desc: "Teks lebih jelas", icon: Contrast },
  { key: "grayscale" as const, label: "Skala Abu-abu", desc: "Mode hitam putih", icon: Palette },
  { key: "dyslexia" as const, label: "Font Disleksia", desc: "Huruf lebih mudah dibaca", icon: BookOpen },
  { key: "spacing" as const, label: "Jarak Teks", desc: "Perbesar spasi baris", icon: AlignJustify },
  { key: "highlightLinks" as const, label: "Sorot Tautan", desc: "Tandai semua link", icon: Link2 },
  { key: "noAnimation" as const, label: "Hentikan Animasi", desc: "Matikan gerakan", icon: Zap },
  { key: "bigCursor" as const, label: "Kursor Besar", desc: "Pointer diperbesar", icon: MousePointer2 },
  { key: "readingGuide" as const, label: "Panduan Baca", desc: "Garis bantu baca", icon: ScanLine },
] as const;

function ReadingGuide({ active }: { active: boolean }) {
  const [y, setY] = useState(-100);

  useEffect(() => {
    if (!active) return;
    const handler = (e: MouseEvent) => setY(e.clientY - 6);
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, [active]);

  if (!active) return null;

  return <div className="a11y-reading-guide" style={{ top: y }} />;
}

export default function AccessibilityWidget() {
  const a11y = useAccessibility();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        close();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, close]);

  return (
    <>
      <ReadingGuide active={a11y.readingGuide} />

      <div data-a11y-widget className="fixed bottom-5 left-5 z-[9999]">
        <button
          ref={buttonRef}
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu aksesibilitas"
          aria-expanded={open}
          className="group relative w-12 h-12 rounded-full bg-primary-dark text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center"
        >
          {open ? (
            <X className="w-5 h-5" />
          ) : (
            <Accessibility className="w-5 h-5" />
          )}
          {a11y.isModified && !open && (
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent border-2 border-white" />
          )}
          <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-foreground/90 text-white text-xs font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
            Aksesibilitas
          </span>
        </button>

        <div
          ref={panelRef}
          role="dialog"
          aria-label="Pengaturan Aksesibilitas"
          className={`absolute bottom-16 left-0 w-80 sm:w-[340px] transition-all duration-300 origin-bottom-left ${
            open
              ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-95 translate-y-2 pointer-events-none"
          }`}
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-border overflow-hidden">
            <div className="bg-gradient-to-r from-primary-dark to-primary px-5 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-white font-bold text-sm">Aksesibilitas</h2>
                  <p className="text-white/50 text-[11px] mt-0.5">Sesuaikan tampilan halaman</p>
                </div>
                {a11y.isModified && (
                  <button
                    onClick={a11y.resetAll}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/70 hover:text-white text-[11px] font-semibold transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="p-4">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-primary/8 flex items-center justify-center">
                      <Type className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">Ukuran Teks</p>
                      <p className="text-[10px] text-muted-foreground">
                        {["80%", "90%", "100%", "110%", "120%"][a11y.fontSize]}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => a11y.setFontSize(a11y.fontSize - 1)}
                    disabled={a11y.fontSize === 0}
                    className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 disabled:opacity-30 disabled:hover:text-muted-foreground disabled:hover:border-border disabled:hover:bg-transparent transition-colors"
                    aria-label="Perkecil teks"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex-1 flex items-center gap-1">
                    {[0, 1, 2, 3, 4].map((level) => (
                      <button
                        key={level}
                        onClick={() => a11y.setFontSize(level)}
                        aria-label={`Ukuran teks ${["80%", "90%", "100%", "110%", "120%"][level]}`}
                        className={`flex-1 h-2 rounded-full transition-all duration-200 ${
                          level <= a11y.fontSize
                            ? "bg-primary"
                            : "bg-border"
                        } ${level === a11y.fontSize ? "scale-y-150" : ""}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => a11y.setFontSize(a11y.fontSize + 1)}
                    disabled={a11y.fontSize === 4}
                    className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 disabled:opacity-30 disabled:hover:text-muted-foreground disabled:hover:border-border disabled:hover:bg-transparent transition-colors"
                    aria-label="Perbesar teks"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="h-px bg-border mb-3" />

              <div className="grid grid-cols-2 gap-1.5">
                {FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  const active = a11y[feat.key];
                  return (
                    <button
                      key={feat.key}
                      onClick={() => a11y.toggle(feat.key)}
                      aria-pressed={active}
                      className={`group flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-200 ${
                        active
                          ? "bg-primary/8 border-primary/25"
                          : "bg-white border-border hover:border-primary/15 hover:bg-muted/50"
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          active
                            ? "bg-primary text-white"
                            : "bg-muted text-muted-foreground group-hover:text-primary group-hover:bg-primary/8"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <p
                          className={`text-[11px] font-semibold leading-tight transition-colors ${
                            active ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {feat.label}
                        </p>
                        <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                          {feat.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-4 py-3 bg-muted/50 border-t border-border">
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                <ChevronRight className="w-3 h-3 shrink-0" />
                <span>Pengaturan tersimpan otomatis di browser Anda</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
