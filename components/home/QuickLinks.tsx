import Link from "next/link";
import { Shield, Megaphone, BookOpen, ShoppingCart, MessageSquare, ExternalLink } from "lucide-react";

const links = [
  {
    label: "PPID",
    desc: "Informasi Publik",
    href: "/ppid",
    icon: Shield,
    internal: true,
  },
  {
    label: "SP4N-LAPOR",
    desc: "Layanan Aspirasi",
    href: "https://www.lapor.go.id",
    icon: Megaphone,
    internal: false,
  },
  {
    label: "JDIH Badung",
    desc: "Jaringan Dokumentasi Hukum",
    href: "https://jdih.badungkab.go.id",
    icon: BookOpen,
    internal: false,
  },
  {
    label: "LPSE Badung",
    desc: "Pengadaan Barang & Jasa",
    href: "https://lpse.badungkab.go.id",
    icon: ShoppingCart,
    internal: false,
  },
  {
    label: "Sidumas",
    desc: "Pengaduan Online",
    href: "https://sidumas.badungkab.go.id",
    icon: MessageSquare,
    internal: false,
  },
];

export default function QuickLinks() {
  return (
    <section className="py-10 bg-muted border-y border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-6 bg-accent/50" />
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Tautan Cepat</p>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {links.map((link) => {
            const Icon = link.icon;
            const Comp = link.internal ? Link : "a";
            const extraProps = link.internal
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" };
            return (
              <Comp
                key={link.label}
                href={link.href}
                {...extraProps}
                className="group flex items-center gap-3 p-3.5 bg-white border border-border rounded-xl hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="shrink-0 w-9 h-9 bg-primary-lighter rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Icon className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-bold text-foreground/80 group-hover:text-primary leading-tight truncate transition-colors">{link.label}</p>
                    {!link.internal && (
                      <ExternalLink className="w-2.5 h-2.5 text-muted-foreground/40 shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground/60 leading-tight truncate hidden sm:block">{link.desc}</p>
                </div>
              </Comp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
