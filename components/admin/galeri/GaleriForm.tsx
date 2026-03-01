"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Save, Upload, X, ImageIcon, Plus } from "lucide-react";

const KATEGORI_LIST = ["Kegiatan", "Acara", "Fasilitas", "Dokumentasi", "Lainnya"];

type GaleriItem = {
  id?: number;
  judul: string;
  gambar: string;
  kategori: string;
  tanggal: string;
};

type Props = { initial?: Partial<GaleriItem> };

export default function GaleriForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = !!initial?.id;

  const [form, setForm] = useState<GaleriItem>({
    id: initial?.id,
    judul: initial?.judul ?? "",
    gambar: initial?.gambar ?? "",
    kategori: initial?.kategori ?? "",
    tanggal: initial?.tanggal ?? new Date().toISOString().split("T")[0],
  });

  const [multiFiles, setMultiFiles] = useState<{ file: File; preview: string; uploading: boolean; done: boolean; url: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const multiInputRef = useRef<HTMLInputElement>(null);

  function setField<K extends keyof GaleriItem>(key: K, val: GaleriItem[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function uploadSingle(file: File): Promise<string> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) throw new Error("Upload gagal");
    const data = await res.json();
    return data.url as string;
  }

  async function handleSingleFile(file: File) {
    if (!file.type.startsWith("image/")) { setError("Hanya file gambar."); return; }
    if (file.size > 5 * 1024 * 1024) { setError("Maks. 5 MB."); return; }
    setError("");
    setUploading(true);
    try {
      const url = await uploadSingle(file);
      setField("gambar", url);
    } catch {
      setError("Upload gagal.");
    } finally {
      setUploading(false);
    }
  }

  function handleMultiSelect(files: FileList) {
    const valid = Array.from(files).filter((f) => f.type.startsWith("image/") && f.size <= 5 * 1024 * 1024);
    const entries = valid.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      uploading: false,
      done: false,
      url: "",
    }));
    setMultiFiles((prev) => [...prev, ...entries]);
  }

  function removeMulti(idx: number) {
    setMultiFiles((prev) => {
      URL.revokeObjectURL(prev[idx].preview);
      return prev.filter((_, i) => i !== idx);
    });
  }

  async function handleSave() {
    if (!form.judul.trim()) { setError("Judul wajib diisi."); return; }
    setError("");
    setSaving(true);

    try {
      if (isEdit) {
        const url = `/api/galeri/${form.id}`;
        const res = await fetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ judul: form.judul, gambar: form.gambar, kategori: form.kategori, tanggal: form.tanggal }),
        });
        if (!res.ok) throw new Error("Gagal");
      } else {
        if (multiFiles.length > 0) {
          for (const entry of multiFiles) {
            const uploadedUrl = entry.url || (await uploadSingle(entry.file));
            await fetch("/api/galeri", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ judul: form.judul, gambar: uploadedUrl, kategori: form.kategori, tanggal: form.tanggal }),
            });
          }
        } else {
          if (!form.gambar) { setError("Pilih foto terlebih dahulu."); setSaving(false); return; }
          const res = await fetch("/api/galeri", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ judul: form.judul, gambar: form.gambar, kategori: form.kategori, tanggal: form.tanggal }),
          });
          if (!res.ok) throw new Error("Gagal");
        }
      }
      router.push("/admin/galeri");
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
          <h1 className="text-xl font-bold text-foreground">{isEdit ? "Edit Foto Galeri" : "Upload Foto Galeri"}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{isEdit ? `ID: ${form.id}` : "Upload satu atau banyak foto"}</p>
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
              <input type="text" value={form.judul} onChange={(e) => setField("judul", e.target.value)} className={inputCls} placeholder="Judul foto / album" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Kategori</label>
                <select value={form.kategori} onChange={(e) => setField("kategori", e.target.value)} className={inputCls}>
                  <option value="">— Pilih Kategori —</option>
                  {KATEGORI_LIST.map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Tanggal</label>
                <input type="date" value={form.tanggal} onChange={(e) => setField("tanggal", e.target.value)} className={inputCls} />
              </div>
            </div>
          </div>

          {!isEdit && (
            <div className="bg-white rounded-xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-foreground">Upload Multi-Foto</label>
                <button
                  type="button"
                  onClick={() => multiInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Pilih Foto
                </button>
              </div>

              <input
                ref={multiInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => { if (e.target.files) handleMultiSelect(e.target.files); e.target.value = ""; }}
              />

              {multiFiles.length > 0 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {multiFiles.map((entry, idx) => (
                    <div key={idx} className="relative rounded-lg overflow-hidden border border-border group">
                      <div className="relative h-24 bg-muted">
                        <Image src={entry.preview} alt="" fill className="object-cover" sizes="150px" />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMulti(idx)}
                        className="absolute top-1 right-1 p-0.5 bg-white/90 rounded text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => multiInputRef.current?.click()}
                    className="h-24 flex flex-col items-center justify-center gap-1 border-2 border-dashed border-border rounded-lg hover:border-primary/40 hover:bg-muted/50 transition-colors text-muted-foreground"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="text-xs">Tambah</span>
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => multiInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/40 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center">
                    <Upload className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">Klik untuk pilih banyak foto sekaligus</p>
                  <p className="text-xs text-muted-foreground/60">JPG, PNG, WebP — maks. 5 MB per file</p>
                </div>
              )}

              {multiFiles.length > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">{multiFiles.length} foto dipilih — setiap foto akan disimpan dengan judul dan kategori yang sama</p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-5">
          {(isEdit || multiFiles.length === 0) && (
            <div className="bg-white rounded-xl border border-border p-5">
              <label className="block text-sm font-medium text-foreground mb-1.5">{isEdit ? "Ganti Foto" : "Foto Tunggal"}</label>
              {form.gambar ? (
                <div className="relative rounded-lg overflow-hidden border border-border group">
                  <div className="relative h-48 bg-muted">
                    <Image src={form.gambar} alt="Preview" fill className="object-cover" sizes="400px" />
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                    <button type="button" onClick={() => inputRef.current?.click()} className="px-3 py-1.5 bg-white text-foreground text-xs font-medium rounded-lg">Ganti</button>
                    <button type="button" onClick={() => setField("gambar", "")} className="p-1.5 bg-white text-red-500 rounded-lg"><X className="w-4 h-4" /></button>
                  </div>
                </div>
              ) : (
                <div
                  onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleSingleFile(f); }}
                  onDragOver={(e) => e.preventDefault()}
                  onClick={() => inputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/40 hover:bg-muted/50 transition-colors"
                >
                  {uploading ? (
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      Mengupload...
                    </div>
                  ) : (
                    <>
                      <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center">
                        <ImageIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">Klik atau drag & drop</p>
                    </>
                  )}
                </div>
              )}
              <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleSingleFile(f); e.target.value = ""; }} />
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Atau URL:</span>
                <input type="text" value={form.gambar} onChange={(e) => setField("gambar", e.target.value)} placeholder="https://..." className="flex-1 px-2 py-1 text-xs border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary" />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-light disabled:opacity-50 transition-colors"
          >
            <Save className="w-4 h-4" />
            {saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : `Upload ${multiFiles.length > 1 ? `${multiFiles.length} Foto` : "Foto"}`}
          </button>
        </div>
      </div>
    </div>
  );
}
