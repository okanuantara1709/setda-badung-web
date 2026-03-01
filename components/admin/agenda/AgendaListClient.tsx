"use client";

import Link from "next/link";
import { useState } from "react";
import { Pencil, Trash2, Clock, MapPin } from "lucide-react";

type Item = {
  id: number;
  judul: string;
  slug: string;
  tanggal: string;
  waktu: string | null;
  lokasi: string | null;
};

function formatTanggal(t: string) {
  const d = new Date(t);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function isUpcoming(t: string) {
  return t >= new Date().toISOString().slice(0, 10);
}

export default function AgendaListClient({ items: initial }: { items: Item[] }) {
  const [items, setItems] = useState(initial);
  const [deleting, setDeleting] = useState<number | null>(null);

  async function handleDelete(id: number) {
    if (!confirm("Hapus agenda ini?")) return;
    setDeleting(id);
    await fetch(`/api/agenda/${id}`, { method: "DELETE" });
    setItems((p) => p.filter((i) => i.id !== id));
    setDeleting(null);
  }

  if (!items.length) {
    return (
      <div className="bg-white rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground text-sm">Belum ada agenda kegiatan.</p>
        <Link href="/admin/agenda/tambah" className="inline-block mt-4 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg">
          Tambah Agenda
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide">Kegiatan</th>
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-36">Tanggal</th>
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-40 hidden md:table-cell">Lokasi</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-24">Status</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-28">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const upcoming = isUpcoming(item.tanggal);
              return (
                <tr key={item.id} className="border-b border-border/50 last:border-0 hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-medium text-foreground line-clamp-1">{item.judul}</p>
                    {item.waktu && (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                        <Clock className="w-3 h-3" />{item.waktu}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{formatTanggal(item.tanggal)}</td>
                  <td className="py-3 px-4 hidden md:table-cell">
                    {item.lokasi && (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate max-w-[120px]">{item.lokasi}</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      upcoming ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"
                    }`}>
                      {upcoming ? "Mendatang" : "Selesai"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <Link href={`/admin/agenda/${item.id}`} className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors" title="Edit">
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button onClick={() => handleDelete(item.id)} disabled={deleting === item.id} className="p-1.5 rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-500 disabled:opacity-40 transition-colors" title="Hapus">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
