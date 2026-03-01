"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";

type Item = { id?: number; judul: string; slug: string; deskripsi: string; tanggal: string; waktu: string; lokasi: string };
type Props = { initial?: Partial<Item> };

function slugify(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 100);
}

export default function AgendaForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const today = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState<Item>({
    id: initial?.id,
    judul: initial?.judul ?? "",
    slug: initial?.slug ?? "",
    deskripsi: initial?.deskripsi ?? "",
    tanggal: initial?.tanggal ?? today,
    waktu: initial?.waktu ?? "",
    lokasi: initial?.lokasi ?? "",
  });
  const [slugManual, setSlugManual] = useState(!!initial?.slug);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof Item>(k: K, v: Item[K]) { setForm((f) => ({ ...f, [k]: v })); }

  function handleJudulChange(val: string) {
    set("judul", val);
    if (!slugManual) set("slug", slugify(val));
  }

  async function handleSave() {
    if (!form.judul.trim()) { setError("Judul wajib diisi."); return; }
    if (!form.tanggal) { setError("Tanggal wajib diisi."); return; }
    if (!form.slug.trim()) { setError("Slug wajib diisi."); return; }
    setError(""); setSaving(true);
    try {
      const url = isEdit ? `/api/agenda/${form.id}` : "/api/agenda";
      const method = isEdit ? "PUT" : "POST";
      const payload = { ...form, waktu: form.waktu || null, lokasi: form.lokasi || null };
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error();
      router.push("/admin/agenda");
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
          <h1 className="text-xl font-bold text-foreground">{isEdit ? "Edit Agenda" : "Tambah Agenda"}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{isEdit ? `ID: ${form.id}` : "Kegiatan baru"}</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light disabled:opacity-50 transition-colors">
          <Save className="w-4 h-4" />
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
      </div>

      {error && <div className="px-4 py-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Judul Kegiatan <span className="text-accent">*</span></label>
              <input type="text" value={form.judul} onChange={(e) => handleJudulChange(e.target.value)} className={inputCls} placeholder="Nama kegiatan" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Slug <span className="text-accent">*</span></label>
              <input type="text" value={form.slug} onChange={(e) => { setSlugManual(true); set("slug", slugify(e.target.value)); }} className={inputCls} placeholder="nama-kegiatan" />
              <p className="text-xs text-muted-foreground mt-1">URL: /informasi/agenda/<strong>{form.slug || "slug"}</strong></p>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Deskripsi</label>
              <textarea rows={4} value={form.deskripsi} onChange={(e) => set("deskripsi", e.target.value)} className={`${inputCls} resize-none`} placeholder="Deskripsi kegiatan (opsional)" />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-border p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Tanggal <span className="text-accent">*</span></label>
              <input type="date" value={form.tanggal} onChange={(e) => set("tanggal", e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Waktu</label>
              <input type="text" value={form.waktu} onChange={(e) => set("waktu", e.target.value)} className={inputCls} placeholder="09.00 WITA" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Lokasi</label>
              <input type="text" value={form.lokasi} onChange={(e) => set("lokasi", e.target.value)} className={inputCls} placeholder="Ruang Rapat Setda" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
