import Image from "next/image";

type Variant = "featured" | "staf-ahli" | "asisten" | "kepala-bagian";

type Props = {
  nama: string;
  jabatan: string;
  foto?: string | null;
  biodata?: string | null;
  variant?: Variant;
};

function getInitials(nama: string): string {
  return nama
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

const variantColors: Record<Variant, string> = {
  featured: "bg-primary text-primary-foreground",
  "staf-ahli": "bg-amber-600 text-white",
  asisten: "bg-blue-600 text-white",
  "kepala-bagian": "bg-slate-500 text-white",
};

export default function PejabatCard({ nama, jabatan, foto, biodata, variant = "kepala-bagian" }: Props) {
  const isFeatured = variant === "featured";
  const initials = getInitials(nama);
  const avatarColor = variantColors[variant];

  if (isFeatured) {
    return (
      <div className="bg-white rounded-2xl overflow-hidden border border-border shadow-md flex flex-col sm:flex-row">
        <div className="relative sm:w-64 h-56 sm:h-auto bg-primary-lighter flex-shrink-0">
          {foto ? (
            <Image
              src={foto}
              alt={nama}
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 100vw, 256px"
              priority
            />
          ) : (
            <div className={`w-full h-full flex items-center justify-center ${avatarColor}`}>
              <span className="text-5xl font-bold opacity-80">{initials}</span>
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col justify-center">
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Sekretaris Daerah</p>
          <h2 className="text-xl font-bold text-foreground leading-snug mb-2">{nama}</h2>
          <p className="text-sm text-muted-foreground mb-3">{jabatan}</p>
          {biodata && <p className="text-sm text-muted-foreground italic border-l-2 border-primary/30 pl-3">{biodata}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-border shadow-sm text-center hover:shadow-md transition-shadow">
      <div className="relative h-44 bg-muted flex-shrink-0">
        {foto ? (
          <Image
            src={foto}
            alt={nama}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center ${avatarColor}`}>
            <span className="text-4xl font-bold opacity-80">{initials}</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-foreground text-sm leading-snug mb-1">{nama}</h3>
        <p className="text-xs text-muted-foreground leading-snug">{jabatan}</p>
      </div>
    </div>
  );
}
