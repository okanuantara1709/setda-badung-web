"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import ImageUpload from "@/components/admin/ImageUpload";
import { Save, Eye, EyeOff } from "lucide-react";

const RichTextEditor = dynamic(() => import("@/components/admin/RichTextEditor"), { ssr: false });

const KATEGORI_LIST = ["Pemerintahan", "Pengadaan", "Kesra", "Hukum", "Pembangunan", "Lainnya"];

type Post = {
  id?: number;
  judul: string;
  slug: string;
  ringkasan: string;
  konten: string;
  gambar: string;
  kategori: string;
  isPublished: boolean;
};

type Props = { initial?: Partial<Post> };

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 100);
}

export default function BeritaForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = !!initial?.id;

  const [form, setForm] = useState<Post>({
    id: initial?.id,
    judul: initial?.judul ?? "",
    slug: initial?.slug ?? "",
    ringkasan: initial?.ringkasan ?? "",
    konten: initial?.konten ?? "",
    gambar: initial?.gambar ?? "",
    kategori: initial?.kategori ?? "",
    isPublished: initial?.isPublished ?? false,
  });
  const [slugManual, setSlugManual] = useState(!!initial?.slug);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function setField<K extends keyof Post>(key: K, val: Post[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  function handleJudulChange(val: string) {
    setField("judul", val);
    if (!slugManual) setField("slug", slugify(val));
  }

  async function handleSave(publish?: boolean) {
    if (!form.judul.trim()) { setError("Judul wajib diisi."); return; }
    if (!form.slug.trim()) { setError("Slug wajib diisi."); return; }
    setError("");
    setSaving(true);

    const payload = {
      ...form,
      isPublished: publish !== undefined ? publish : form.isPublished,
      publishedAt: (publish !== undefined ? publish : form.isPublished) ? new Date().toISOString() : null,
    };

    try {
      const url = isEdit ? `/api/posts/${form.id}` : "/api/posts";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Gagal menyimpan");
      router.push("/admin/berita");
      router.refresh();
    } catch {
      setError("Gagal menyimpan. Silakan coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  const inputCls = "w-full px-3 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">{isEdit ? "Edit Berita" : "Tambah Berita"}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{isEdit ? `ID: ${form.id}` : "Artikel baru"}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 border border-border bg-white text-sm font-medium rounded-lg hover:bg-muted disabled:opacity-50 transition-colors"
          >
            <EyeOff className="w-4 h-4" />
            Simpan Draft
          </button>
          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light disabled:opacity-50 transition-colors"
          >
            <Eye className="w-4 h-4" />
            {saving ? "Menyimpan..." : "Publikasikan"}
          </button>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Judul <span className="text-accent">*</span></label>
              <input type="text" value={form.judul} onChange={(e) => handleJudulChange(e.target.value)} className={inputCls} placeholder="Judul berita" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Slug <span className="text-accent">*</span></label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => { setSlugManual(true); setField("slug", slugify(e.target.value)); }}
                className={inputCls}
                placeholder="judul-berita-anda"
              />
              <p className="text-xs text-muted-foreground mt-1">URL: /informasi/berita/<strong>{form.slug || "slug"}</strong></p>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Ringkasan</label>
              <textarea rows={3} value={form.ringkasan} onChange={(e) => setField("ringkasan", e.target.value)} className={`${inputCls} resize-none`} placeholder="Ringkasan singkat berita (opsional)" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-5">
            <label className="block text-sm font-medium text-foreground mb-3">Konten</label>
            <RichTextEditor value={form.konten} onChange={(v) => setField("konten", v)} placeholder="Tulis konten berita..." />
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Kategori</label>
              <select value={form.kategori} onChange={(e) => setField("kategori", e.target.value)} className={inputCls}>
                <option value="">— Pilih Kategori —</option>
                {KATEGORI_LIST.map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-sm font-medium text-foreground">Status</span>
              <button
                type="button"
                onClick={() => setField("isPublished", !form.isPublished)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  form.isPublished ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-muted text-muted-foreground hover:bg-border"
                }`}
              >
                {form.isPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {form.isPublished ? "Publik" : "Draft"}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-5">
            <ImageUpload value={form.gambar} onChange={(v) => setField("gambar", v)} label="Gambar Utama" />
          </div>

          <button
            type="button"
            onClick={() => handleSave()}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-light disabled:opacity-50 transition-colors"
          >
            <Save className="w-4 h-4" />
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}
