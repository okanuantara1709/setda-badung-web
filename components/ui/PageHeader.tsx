import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

type Breadcrumb = {
  label: string;
  href?: string;
};

type Props = {
  breadcrumbs: Breadcrumb[];
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  badge?: string;
};

export default function PageHeader({ breadcrumbs, title, subtitle, icon: Icon, badge }: Props) {
  return (
    <div className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white py-14 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 80' fill='none'%3E%3Cpath d='M0 40 Q25 10 50 40 Q75 70 100 40 Q125 10 150 40 Q175 70 200 40 Q225 10 250 40 Q275 70 300 40 Q325 10 350 40 Q375 70 400 40' stroke='%23d4a23e' stroke-width='2' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat-x",
          backgroundSize: "400px 80px",
          backgroundPosition: "bottom",
        }}
      />
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5"
        style={{ background: "radial-gradient(circle, #d4a23e 0%, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-white/50 text-sm mb-5 flex-wrap">
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-white/30" />}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-accent transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white/80">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {Icon && (
            <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6 text-accent" />
            </div>
          )}
          <div>
            {badge && (
              <span className="inline-block mb-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-semibold tracking-wider">
                {badge}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">{title}</h1>
            {subtitle && (
              <p className="text-white/60 mt-1.5 text-sm md:text-base max-w-2xl">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="mt-5 h-0.5 w-16 bg-gradient-to-r from-accent to-accent-dark rounded-full" />
      </div>
    </div>
  );
}
