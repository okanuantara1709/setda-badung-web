"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

type GaleriItem = {
  id: number;
  judul: string;
  gambar: string;
  kategori: string | null;
  tanggal: string | null;
  createdAt: Date | null;
};

function formatTanggal(d: string | Date | null) {
  if (!d) return "-";
  return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default function GaleriListClient({ items: initial }: { items: GaleriItem[] }) {
  const [items, setItems] = useState(initial);
  const [deleting, setDeleting] = useState<number | null>(null);

  async function handleDelete(id: number) {
    if (!confirm("Hapus foto ini dari galeri?")) return;
    setDeleting(id);
    await fetch(`/api/galeri/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
    setDeleting(null);
  }

  if (!items.length) {
    return (
      <div className="bg-white rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground text-sm">Belum ada foto di galeri.</p>
        <Link href="/admin/galeri/tambah" className="inline-block mt-4 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg">
          Upload Foto Pertama
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
      {items.map((item) => (
        <div key={item.id} className="bg-white rounded-xl border border-border overflow-hidden group">
          <div className="relative h-40 bg-muted">
            {item.gambar ? (
              <Image src={item.gambar} alt={item.judul} fill className="object-cover" sizes="300px" />
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground text-xs">No Image</div>
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <Link
                href={`/admin/galeri/${item.id}`}
                className="p-2 bg-white rounded-lg text-foreground hover:bg-muted transition-colors"
                title="Edit"
              >
                <Pencil className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={() => handleDelete(item.id)}
                disabled={deleting === item.id}
                className="p-2 bg-white rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-40 transition-colors"
                title="Hapus"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="p-3">
            <p className="text-xs font-medium text-foreground line-clamp-1">{item.judul}</p>
            <div className="flex items-center justify-between mt-1">
              {item.kategori && (
                <span className="text-xs text-primary">{item.kategori}</span>
              )}
              <span className="text-xs text-muted-foreground ml-auto">{formatTanggal(item.tanggal ?? item.createdAt)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
