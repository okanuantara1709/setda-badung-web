"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Pencil, Trash2, ToggleLeft, ToggleRight } from "lucide-react";

type Item = {
  id: number;
  judul: string;
  slug: string;
  tanggal: string;
  isActive: boolean | null;
};

function formatTanggal(t: string) {
  return new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default function PengumumanListClient({ items: initial }: { items: Item[] }) {
  const [items, setItems] = useState(initial);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [, startToggle] = useTransition();

  async function handleDelete(id: number) {
    if (!confirm("Hapus pengumuman ini?")) return;
    setDeleting(id);
    await fetch(`/api/pengumuman/${id}`, { method: "DELETE" });
    setItems((p) => p.filter((i) => i.id !== id));
    setDeleting(null);
  }

  function handleToggle(item: Item) {
    startToggle(async () => {
      await fetch(`/api/pengumuman/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !item.isActive }),
      });
      setItems((p) => p.map((i) => i.id === item.id ? { ...i, isActive: !i.isActive } : i));
    });
  }

  if (!items.length) {
    return (
      <div className="bg-white rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground text-sm">Belum ada pengumuman.</p>
        <Link href="/admin/pengumuman/tambah" className="inline-block mt-4 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg">
          Tambah Pengumuman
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
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide">Judul</th>
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-36">Tanggal</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-24">Status</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-28">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border/50 last:border-0 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4">
                  <p className="font-medium text-foreground line-clamp-1">{item.judul}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.slug}</p>
                </td>
                <td className="py-3 px-4 text-muted-foreground text-xs">{formatTanggal(item.tanggal)}</td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => handleToggle(item)}
                    title={item.isActive ? "Nonaktifkan" : "Aktifkan"}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      item.isActive ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-muted text-muted-foreground hover:bg-border"
                    }`}
                  >
                    {item.isActive ? <ToggleRight className="w-3.5 h-3.5" /> : <ToggleLeft className="w-3.5 h-3.5" />}
                    {item.isActive ? "Aktif" : "Nonaktif"}
                  </button>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-1">
                    <Link href={`/admin/pengumuman/${item.id}`} className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors" title="Edit">
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button onClick={() => handleDelete(item.id)} disabled={deleting === item.id} className="p-1.5 rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-500 disabled:opacity-40 transition-colors" title="Hapus">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
