"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Pencil, Trash2, Eye, EyeOff, ChevronUp, ChevronDown, GripVertical } from "lucide-react";

type LayananItem = {
  id: number;
  judul: string;
  slug: string;
  deskripsi: string | null;
  ikon: string | null;
  urutan: number | null;
  isActive: boolean | null;
  createdAt: Date | null;
};

export default function LayananListClient({ items: initial }: { items: LayananItem[] }) {
  const [items, setItems] = useState(initial);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [toggling, startToggle] = useTransition();

  async function handleDelete(id: number) {
    if (!confirm("Hapus layanan ini?")) return;
    setDeleting(id);
    await fetch(`/api/layanan/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
    setDeleting(null);
  }

  async function handleToggleActive(item: LayananItem) {
    const nowActive = !item.isActive;
    startToggle(async () => {
      await fetch(`/api/layanan/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: nowActive }),
      });
      setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, isActive: nowActive } : i));
    });
  }

  async function moveItem(idx: number, dir: -1 | 1) {
    const newItems = [...items];
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= newItems.length) return;
    [newItems[idx], newItems[swapIdx]] = [newItems[swapIdx], newItems[idx]];
    setItems(newItems);
    await Promise.all([
      fetch(`/api/layanan/${newItems[idx].id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urutan: idx }),
      }),
      fetch(`/api/layanan/${newItems[swapIdx].id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urutan: swapIdx }),
      }),
    ]);
  }

  if (!items.length) {
    return (
      <div className="bg-white rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground text-sm">Belum ada data layanan.</p>
        <Link href="/admin/layanan/tambah" className="inline-block mt-4 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg">
          Tambah Layanan Pertama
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
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-16">Urutan</th>
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide">Layanan</th>
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-16">Ikon</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-24">Status</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-32">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={item.id} className="border-b border-border/50 last:border-0 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1">
                    <GripVertical className="w-3.5 h-3.5 text-muted-foreground/40" />
                    <div className="flex flex-col gap-0.5">
                      <button onClick={() => moveItem(idx, -1)} disabled={idx === 0} className="text-muted-foreground hover:text-foreground disabled:opacity-20 transition-colors">
                        <ChevronUp className="w-3 h-3" />
                      </button>
                      <button onClick={() => moveItem(idx, 1)} disabled={idx === items.length - 1} className="text-muted-foreground hover:text-foreground disabled:opacity-20 transition-colors">
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <p className="font-medium text-foreground">{item.judul}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.slug}</p>
                  {item.deskripsi && (
                    <p className="text-xs text-muted-foreground/70 mt-0.5 line-clamp-1">{item.deskripsi}</p>
                  )}
                </td>
                <td className="py-3 px-4">
                  {item.ikon && (
                    <span className="text-lg">{item.ikon}</span>
                  )}
                </td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => handleToggleActive(item)}
                    disabled={toggling}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors disabled:opacity-50 ${
                      item.isActive
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-muted text-muted-foreground hover:bg-border"
                    }`}
                  >
                    {item.isActive ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {item.isActive ? "Aktif" : "Nonaktif"}
                  </button>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-1">
                    <Link
                      href={`/admin/layanan/${item.id}`}
                      className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                      title="Edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={deleting === item.id}
                      className="p-1.5 rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-500 disabled:opacity-40 transition-colors"
                      title="Hapus"
                    >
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
