"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Users, Layers, LayoutGrid } from "lucide-react";

const stats = [
  { nilai: 3, suffix: "", label: "Asisten", sublabel: "Koordinator", icon: Layers },
  { nilai: 12, suffix: "", label: "Bagian", sublabel: "Unit Kerja", icon: LayoutGrid },
  { nilai: 500, suffix: "+", label: "ASN", sublabel: "Pegawai Setda", icon: Users },
  { nilai: 8, suffix: "+", label: "Layanan", sublabel: "Publik Aktif", icon: Building2 },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const startTime = performance.now();

    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }, [active, target, duration]);

  return count;
}

function StatItem({
  nilai, suffix, label, sublabel, icon: Icon, active, isLast,
}: (typeof stats)[0] & { active: boolean; isLast: boolean }) {
  const count = useCountUp(nilai, 1800, active);

  return (
    <div className="relative flex items-center gap-4 px-6 py-4">
      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-accent" />
      </div>

      <div>
        <div className="text-2xl md:text-3xl font-extrabold text-foreground tabular-nums leading-none">
          {active ? count : 0}
          <span className="text-accent">{suffix}</span>
        </div>
        <div className="text-sm font-semibold text-foreground/80 mt-0.5">{label}</div>
        <div className="text-xs text-muted-foreground">{sublabel}</div>
      </div>

      {!isLast && (
        <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-10 w-px bg-border" />
      )}
    </div>
  );
}

export default function StatistikSetda() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white border-b border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-border/60">
          {stats.map((s, i) => (
            <StatItem
              key={i}
              {...s}
              active={active}
              isLast={i === stats.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
