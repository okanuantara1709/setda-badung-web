"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

type Slide = {
  id: number;
  judul: string;
  subtitle: string | null;
  deskripsi: string | null;
  gambar: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
};

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const INTERVAL = 6000;

  const goTo = useCallback(
    (index: number) => {
      if (animating || index === current) return;
      setAnimating(true);
      setProgress(0);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 500);
    },
    [animating, current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo, slides.length]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo, slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    setProgress(0);
    const step = 50;
    const inc = (step / INTERVAL) * 100;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          next();
          return 0;
        }
        return p + inc;
      });
    }, step);
    return () => clearInterval(timer);
  }, [paused, current, next, slides.length]);

  if (!slides.length) return null;
  const slide = slides[current];

  return (
    <section className="relative h-[700px] md:h-[820px] overflow-hidden bg-primary-dark">
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            i === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          {s.gambar && (
            <Image
              src={s.gambar}
              alt={s.judul}
              fill
              className="object-cover"
              priority={i === 0}
              sizes="100vw"
            />
          )}
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/92 via-primary-dark/60 to-primary-dark/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent" />

      {current === 0 && (
        <div
          className={`absolute top-0 bottom-14 hidden lg:block transition-all duration-500 delay-100 w-[600px] ${
            animating ? "opacity-0 translate-y-6" : "opacity-100 translate-y-0"
          }`}
          style={{ right: "max(2rem, calc((100vw - 80rem) / 2 + 2rem))" }}
        >
          <Image
            src="/bupati-wakil.png"
            alt="Bupati dan Wakil Bupati Badung"
            fill
            className="object-contain object-bottom drop-shadow-2xl"
            priority
            sizes="600px"
          />
        </div>
      )}

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div
            className={`lg:col-span-8 transition-all duration-500 ${
              animating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-accent/20 border border-accent/35 backdrop-blur-sm">
                <div className="w-5 h-5 rounded-full bg-accent/30 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                </div>
                <span className="text-accent text-xs font-bold tracking-wider uppercase">
                  Kabupaten Badung
                </span>
              </div>
              {slides.length > 1 && (
                <span className="text-white/30 text-xs font-mono">
                  {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-4 drop-shadow-sm tracking-tight">
              {slide.judul}
            </h1>

            {slide.subtitle && (
              <p className="text-lg md:text-xl font-semibold text-accent mb-4">
                {slide.subtitle}
              </p>
            )}

            {slide.deskripsi && (
              <p className="text-white/65 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
                {slide.deskripsi}
              </p>
            )}

            <div className="flex items-center flex-wrap gap-3">
              {slide.ctaLabel && slide.ctaHref && (
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-rose-600/25 hover:shadow-rose-500/40 hover:-translate-y-0.5 text-sm"
                >
                  {slide.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/25 hover:border-white/50 bg-white/10 hover:bg-white/18 backdrop-blur-sm text-white font-medium rounded-xl transition-all duration-200 text-sm"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-4" />
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-6 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white transition-all"
                  aria-label="Slide sebelumnya"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setPaused((p) => !p)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white transition-all"
                  aria-label={paused ? "Putar" : "Jeda"}
                >
                  {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={next}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white transition-all"
                  aria-label="Slide selanjutnya"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2 flex-1">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => goTo(i)}
                    className={`relative h-1 rounded-full transition-all duration-300 overflow-hidden ${
                      i === current ? "flex-[2] bg-white/20" : "flex-1 bg-white/15 hover:bg-white/30"
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  >
                    {i === current && (
                      <div
                        className="absolute inset-y-0 left-0 bg-accent rounded-full transition-none"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <span className="text-white/40 text-xs font-mono shrink-0">
                {String(current + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
