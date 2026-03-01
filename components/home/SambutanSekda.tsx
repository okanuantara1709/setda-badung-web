import Image from "next/image";
import Link from "next/link";
import { Quote, ArrowRight } from "lucide-react";

export default function SambutanSekda() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-accent to-transparent opacity-60" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 50%, rgba(26,58,107,0.04) 0%, transparent 50%), radial-gradient(circle at 90% 20%, rgba(201,146,42,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/8 via-transparent to-accent/8 blur-xl" />
              <div className="relative w-52 h-64 md:w-60 md:h-72 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/60">
                <Image
                  src="/foto-sekda.jpg"
                  alt="Dr. Ir. Ida Bagus Surya Suamba ST MT"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl border border-border/60 px-4 py-3 min-w-[160px]">
                <p className="text-xs font-bold text-foreground leading-snug">Dr. Ir. Ida Bagus</p>
                <p className="text-xs font-bold text-foreground leading-snug">Surya Suamba ST MT</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <p className="text-[10px] text-muted-foreground font-medium">Sekretaris Daerah</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-px w-6 bg-accent" />
              <span className="text-accent text-xs font-bold uppercase tracking-widest">Sambutan Pimpinan</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6 leading-tight tracking-tight">
              Melayani dengan{" "}
              <span className="relative inline-block">
                <span className="text-primary">Integritas</span>
              </span>{" "}
              &{" "}
              <span className="text-accent-dark">Profesionalisme</span>
            </h2>

            <div className="relative pl-6 border-l-2 border-accent/30 mb-8">
              <Quote className="absolute -left-3.5 -top-1 w-6 h-6 text-accent/40 fill-accent/8" />
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed italic">
                Sekretariat Daerah Kabupaten Badung berkomitmen untuk mewujudkan tata kelola pemerintahan yang baik,
                transparan, dan akuntabel. Bersama seluruh aparatur, kami terus berinovasi dalam memberikan layanan
                terbaik kepada masyarakat Badung yang kita cintai.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-px flex-1 max-w-12 bg-border" />
                <span className="text-xs text-muted-foreground/60 font-medium">Kabupaten Badung</span>
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-4">
              <Link
                href="/profil/struktur-organisasi"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-md shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                Lihat Profil Pimpinan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/profil/tentang"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-primary/30 hover:bg-primary-lighter text-foreground/70 hover:text-primary text-sm font-semibold rounded-xl transition-all duration-200"
              >
                Tentang Setda
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
