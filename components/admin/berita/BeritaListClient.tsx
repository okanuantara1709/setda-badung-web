"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Eye, EyeOff } from "lucide-react";

type Post = {
  id: number;
  judul: string;
  slug: string;
  kategori: string | null;
  isPublished: boolean | null;
  publishedAt: Date | null;
  createdAt: Date | null;
};

function formatTanggal(d: Date | null) {
  if (!d) return "-";
  return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default function BeritaListClient({ items: initial }: { items: Post[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [toggling, startToggle] = useTransition();

  async function handleDelete(id: number) {
    if (!confirm("Hapus berita ini?")) return;
    setDeleting(id);
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
    setDeleting(null);
  }

  async function handleTogglePublish(item: Post) {
    const nowPublished = !item.isPublished;
    startToggle(async () => {
      await fetch(`/api/posts/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isPublished: nowPublished,
          publishedAt: nowPublished ? new Date().toISOString() : null,
        }),
      });
      setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, isPublished: nowPublished } : i));
    });
  }

  if (!items.length) {
    return (
      <div className="bg-white rounded-xl border border-border p-12 text-center">
        <p className="text-muted-foreground text-sm">Belum ada berita.</p>
        <Link href="/admin/berita/tambah" className="inline-block mt-4 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg">
          Tambah Berita Pertama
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
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-28">Kategori</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-24">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-32">Tanggal</th>
              <th className="text-center py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide w-32">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border/50 last:border-0 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4">
                  <p className="font-medium text-foreground line-clamp-1">{item.judul}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.slug}</p>
                </td>
                <td className="py-3 px-4">
                  {item.kategori && (
                    <span className="px-2 py-0.5 bg-primary-lighter text-primary text-xs rounded-full">{item.kategori}</span>
                  )}
                </td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => handleTogglePublish(item)}
                    disabled={toggling}
                    title={item.isPublished ? "Jadikan Draft" : "Publikasikan"}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors disabled:opacity-50 ${
                      item.isPublished
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-muted text-muted-foreground hover:bg-border"
                    }`}
                  >
                    {item.isPublished ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {item.isPublished ? "Publik" : "Draft"}
                  </button>
                </td>
                <td className="py-3 px-4 text-muted-foreground text-xs">
                  {formatTanggal(item.publishedAt ?? item.createdAt)}
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-1">
                    <Link
                      href={`/admin/berita/${item.id}`}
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
