"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "@/components/admin/ImageUpload";
import { Save, Eye, EyeOff } from "lucide-react";

type HeroSlide = {
  id?: number;
  judul: string;
  subtitle: string;
  deskripsi: string;
  gambar: string;
  ctaLabel: string;
  ctaHref: string;
  urutan: number;
  isActive: boolean;
};

type Props = { initial?: Partial<HeroSlide> };

export default function HeroSlideForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = !!initial?.id;

  const [form, setForm] = useState<HeroSlide>({
    id: initial?.id,
    judul: initial?.judul ?? "",
    subtitle: initial?.subtitle ?? "",
    deskripsi: initial?.deskripsi ?? "",
    gambar: initial?.gambar ?? "",
    ctaLabel: initial?.ctaLabel ?? "",
    ctaHref: initial?.ctaHref ?? "",
    urutan: initial?.urutan ?? 0,
    isActive: initial?.isActive ?? true,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function setField<K extends keyof HeroSlide>(key: K, val: HeroSlide[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function handleSave() {
    if (!form.judul.trim()) { setError("Judul wajib diisi."); return; }
    setError("");
    setSaving(true);

    try {
      const url = isEdit ? `/api/hero-slides/${form.id}` : "/api/hero-slides";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: form.judul,
          subtitle: form.subtitle,
          deskripsi: form.deskripsi,
          gambar: form.gambar,
          ctaLabel: form.ctaLabel,
          ctaHref: form.ctaHref,
          urutan: form.urutan,
          isActive: form.isActive,
        }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan");
      router.push("/admin/hero-slides");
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
          <h1 className="text-xl font-bold text-foreground">{isEdit ? "Edit Hero Slide" : "Tambah Hero Slide"}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{isEdit ? `ID: ${form.id}` : "Slide baru untuk beranda"}</p>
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
              <label className="block text-sm font-medium text-foreground mb-1.5">Judul <span className="text-accent">*</span></label>
              <input type="text" value={form.judul} onChange={(e) => setField("judul", e.target.value)} className={inputCls} placeholder="Judul utama slide" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Subtitle</label>
              <input type="text" value={form.subtitle} onChange={(e) => setField("subtitle", e.target.value)} className={inputCls} placeholder="Teks di bawah judul" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Deskripsi</label>
              <textarea rows={3} value={form.deskripsi} onChange={(e) => setField("deskripsi", e.target.value)} className={`${inputCls} resize-none`} placeholder="Teks deskripsi pendek (opsional)" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Tombol CTA (Call to Action)</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Label Tombol</label>
                <input type="text" value={form.ctaLabel} onChange={(e) => setField("ctaLabel", e.target.value)} className={inputCls} placeholder="Selengkapnya" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Link Tujuan</label>
                <input type="text" value={form.ctaHref} onChange={(e) => setField("ctaHref", e.target.value)} className={inputCls} placeholder="/layanan" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-border p-5">
            <ImageUpload value={form.gambar} onChange={(v) => setField("gambar", v)} label="Gambar Background Slide" />
          </div>

          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Urutan Tampil</label>
              <input type="number" value={form.urutan} onChange={(e) => setField("urutan", Number(e.target.value))} className={inputCls} min={0} />
              <p className="text-xs text-muted-foreground mt-1">Angka lebih kecil tampil lebih dulu</p>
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
