"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Save, Eye, EyeOff } from "lucide-react";

const RichTextEditor = dynamic(() => import("@/components/admin/RichTextEditor"), { ssr: false });

type LayananItem = {
  id?: number;
  judul: string;
  slug: string;
  deskripsi: string;
  konten: string;
  ikon: string;
  urutan: number;
  isActive: boolean;
};

type Props = { initial?: Partial<LayananItem> };

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 100);
}

const IKON_LIST = ["🏛️", "📋", "📄", "🤝", "⚖️", "🌐", "📊", "🏗️", "💼", "📝", "🔍", "📞", "🚑", "🎓", "🌿"];

export default function LayananForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = !!initial?.id;

  const [form, setForm] = useState<LayananItem>({
    id: initial?.id,
    judul: initial?.judul ?? "",
    slug: initial?.slug ?? "",
    deskripsi: initial?.deskripsi ?? "",
    konten: initial?.konten ?? "",
    ikon: initial?.ikon ?? "",
    urutan: initial?.urutan ?? 0,
    isActive: initial?.isActive ?? true,
  });
  const [slugManual, setSlugManual] = useState(!!initial?.slug);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function setField<K extends keyof LayananItem>(key: K, val: LayananItem[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  function handleJudulChange(val: string) {
    setField("judul", val);
    if (!slugManual) setField("slug", slugify(val));
  }

  async function handleSave() {
    if (!form.judul.trim()) { setError("Judul wajib diisi."); return; }
    if (!form.slug.trim()) { setError("Slug wajib diisi."); return; }
    setError("");
    setSaving(true);

    try {
      const url = isEdit ? `/api/layanan/${form.id}` : "/api/layanan";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ judul: form.judul, slug: form.slug, deskripsi: form.deskripsi, konten: form.konten, ikon: form.ikon, urutan: form.urutan, isActive: form.isActive }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan");
      router.push("/admin/layanan");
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
          <h1 className="text-xl font-bold text-foreground">{isEdit ? "Edit Layanan" : "Tambah Layanan"}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{isEdit ? `ID: ${form.id}` : "Layanan baru"}</p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light disabled:opacity-50 transition-colors"
        >
          <Save className="w-4 h-4" />
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
      </div>

      {error && (
        <div className="px-4 py-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Judul Layanan <span className="text-accent">*</span></label>
              <input type="text" value={form.judul} onChange={(e) => handleJudulChange(e.target.value)} className={inputCls} placeholder="Nama layanan" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Slug <span className="text-accent">*</span></label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => { setSlugManual(true); setField("slug", slugify(e.target.value)); }}
                className={inputCls}
                placeholder="nama-layanan"
              />
              <p className="text-xs text-muted-foreground mt-1">URL: /layanan/<strong>{form.slug || "slug"}</strong></p>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Deskripsi Singkat</label>
              <textarea rows={3} value={form.deskripsi} onChange={(e) => setField("deskripsi", e.target.value)} className={`${inputCls} resize-none`} placeholder="Deskripsi singkat layanan" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-5">
            <label className="block text-sm font-medium text-foreground mb-3">Konten Detail</label>
            <RichTextEditor value={form.konten} onChange={(v) => setField("konten", v)} placeholder="Tulis detail layanan..." />
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Ikon</label>
              <input type="text" value={form.ikon} onChange={(e) => setField("ikon", e.target.value)} className={inputCls} placeholder="Emoji atau kode ikon" />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {IKON_LIST.map((ikon) => (
                  <button
                    key={ikon}
                    type="button"
                    onClick={() => setField("ikon", ikon)}
                    className={`text-xl p-1.5 rounded-lg border transition-colors ${form.ikon === ikon ? "border-primary bg-primary/10" : "border-border hover:bg-muted"}`}
                  >
                    {ikon}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Urutan Tampil</label>
              <input type="number" value={form.urutan} onChange={(e) => setField("urutan", Number(e.target.value))} className={inputCls} min={0} />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-sm font-medium text-foreground">Status</span>
              <button
                type="button"
                onClick={() => setField("isActive", !form.isActive)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  form.isActive ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-muted text-muted-foreground hover:bg-border"
                }`}
              >
                {form.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {form.isActive ? "Aktif" : "Nonaktif"}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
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
