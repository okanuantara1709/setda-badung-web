"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useTransition } from "react";
import { Pencil, Trash2, Eye, EyeOff, ChevronUp, ChevronDown, GripVertical } from "lucide-react";

type HeroSlide = {
  id: number;
  judul: string;
  subtitle: string | null;
  gambar: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
  urutan: number | null;
  isActive: boolean | null;
  createdAt: Date | null;
};

export default function HeroSlideListClient({ items: initial }: { items: HeroSlide[] }) {
  const [items, setItems] = useState(initial);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [toggling, startToggle] = useTransition();

  async function handleDelete(id: number) {
    if (!confirm("Hapus slide ini?")) return;
    setDeleting(id);
    await fetch(`/api/hero-slides/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
    setDeleting(null);
  }

  async function handleToggleActive(item: HeroSlide) {
    const nowActive = !item.isActive;
    startToggle(async () => {
      await fetch(`/api/hero-slides/${item.id}`, {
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
      fetch(`/api/hero-slides/${newItems[idx].id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urutan: idx }),
      }),
      fetch(`/api/hero-slides/${newItems[swapIdx].id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urutan: swapIdx }),
      }),
    ]);
  }

  if (!items.length) {
    return (
      <div className="bg-white rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground text-sm">Belum ada hero slide.</p>
        <Link href="/admin/hero-slides/tambah" className="inline-block mt-4 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg">
          Tambah Slide Pertama
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.id} className="bg-white rounded-xl border border-border overflow-hidden flex gap-0">
          <div className="flex items-center px-3 gap-1 border-r border-border">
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

          {item.gambar && (
            <div className="relative w-32 h-20 shrink-0 bg-muted">
              <Image src={item.gambar} alt={item.judul} fill className="object-cover" sizes="128px" />
            </div>
          )}

          <div className="flex-1 px-4 py-3 min-w-0">
            <p className="font-medium text-foreground line-clamp-1">{item.judul}</p>
            {item.subtitle && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{item.subtitle}</p>}
            {item.ctaLabel && (
              <span className="inline-block mt-1.5 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded">
                CTA: {item.ctaLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 px-4 shrink-0">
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
            <Link
              href={`/admin/hero-slides/${item.id}`}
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
        </div>
      ))}
    </div>
  );
}
