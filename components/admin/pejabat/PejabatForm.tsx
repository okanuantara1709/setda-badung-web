"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "@/components/admin/ImageUpload";
import { Save, Eye, EyeOff } from "lucide-react";

type PejabatItem = {
  id?: number;
  nama: string;
  jabatan: string;
  foto: string;
  urutan: number;
  isActive: boolean;
};

type Props = { initial?: Partial<PejabatItem> };

export default function PejabatForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = !!initial?.id;

  const [form, setForm] = useState<PejabatItem>({
    id: initial?.id,
    nama: initial?.nama ?? "",
    jabatan: initial?.jabatan ?? "",
    foto: initial?.foto ?? "",
    urutan: initial?.urutan ?? 0,
    isActive: initial?.isActive ?? true,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function setField<K extends keyof PejabatItem>(key: K, val: PejabatItem[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function handleSave() {
    if (!form.nama.trim()) { setError("Nama wajib diisi."); return; }
    if (!form.jabatan.trim()) { setError("Jabatan wajib diisi."); return; }
    setError("");
    setSaving(true);

    try {
      const url = isEdit ? `/api/pejabat/${form.id}` : "/api/pejabat";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama: form.nama, jabatan: form.jabatan, foto: form.foto, urutan: form.urutan, isActive: form.isActive }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan");
      router.push("/admin/pejabat");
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
          <h1 className="text-xl font-bold text-foreground">{isEdit ? "Edit Pejabat" : "Tambah Pejabat"}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{isEdit ? `ID: ${form.id}` : "Data pejabat baru"}</p>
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
              <label className="block text-sm font-medium text-foreground mb-1.5">Nama <span className="text-accent">*</span></label>
              <input type="text" value={form.nama} onChange={(e) => setField("nama", e.target.value)} className={inputCls} placeholder="Nama lengkap pejabat" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Jabatan <span className="text-accent">*</span></label>
              <input type="text" value={form.jabatan} onChange={(e) => setField("jabatan", e.target.value)} className={inputCls} placeholder="Jabatan / posisi" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Urutan Tampil</label>
              <input
                type="number"
                value={form.urutan}
                onChange={(e) => setField("urutan", Number(e.target.value))}
                className={inputCls}
                min={0}
                placeholder="0"
              />
              <p className="text-xs text-muted-foreground mt-1">Angka lebih kecil tampil lebih dulu</p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-border p-5">
            <ImageUpload value={form.foto} onChange={(v) => setField("foto", v)} label="Foto Pejabat" />
          </div>

          <div className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Status Tampil</span>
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
