"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useTransition } from "react";
import { Pencil, Trash2, Eye, EyeOff, GripVertical, ChevronUp, ChevronDown } from "lucide-react";

type PejabatItem = {
  id: number;
  nama: string;
  jabatan: string;
  foto: string | null;
  urutan: number | null;
  isActive: boolean | null;
  createdAt: Date | null;
};

export default function PejabatListClient({ items: initial }: { items: PejabatItem[] }) {
  const [items, setItems] = useState(initial);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [toggling, startToggle] = useTransition();

  async function handleDelete(id: number) {
    if (!confirm("Hapus pejabat ini?")) return;
    setDeleting(id);
    await fetch(`/api/pejabat/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
    setDeleting(null);
  }

  async function handleToggleActive(item: PejabatItem) {
    const nowActive = !item.isActive;
    startToggle(async () => {
      await fetch(`/api/pejabat/${item.id}`, {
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
      fetch(`/api/pejabat/${newItems[idx].id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urutan: idx }),
      }),
      fetch(`/api/pejabat/${newItems[swapIdx].id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urutan: swapIdx }),
      }),
    ]);
  }

  if (!items.length) {
    return (
      <div className="bg-white rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground text-sm">Belum ada data pejabat.</p>
        <Link href="/admin/pejabat/tambah" className="inline-block mt-4 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg">
          Tambah Pejabat Pertama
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
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide">Nama & Jabatan</th>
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
                  <div className="flex items-center gap-3">
                    {item.foto ? (
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-muted shrink-0">
                        <Image src={item.foto} alt={item.nama} fill className="object-cover" sizes="40px" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-primary text-xs font-bold">{item.nama.charAt(0)}</span>
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-foreground">{item.nama}</p>
                      <p className="text-xs text-muted-foreground">{item.jabatan}</p>
                    </div>
                  </div>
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
                      href={`/admin/pejabat/${item.id}`}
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
