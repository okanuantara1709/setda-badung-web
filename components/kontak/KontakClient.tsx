"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

type FormState = {
  nama: string;
  email: string;
  telepon: string;
  subjek: string;
  pesan: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { nama: "", email: "", telepon: "", subjek: "", pesan: "" };

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.nama.trim()) errors.nama = "Nama wajib diisi";
  if (!form.email.trim()) {
    errors.email = "Email wajib diisi";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Format email tidak valid";
  }
  if (!form.subjek.trim()) errors.subjek = "Subjek wajib diisi";
  if (!form.pesan.trim()) {
    errors.pesan = "Pesan wajib diisi";
  } else if (form.pesan.trim().length < 20) {
    errors.pesan = "Pesan minimal 20 karakter";
  }
  return errors;
}

export default function KontakClient() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [sukses, setSukses] = useState(false);
  const [serverError, setServerError] = useState("");

  function set(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setServerError("");
    try {
      const res = await fetch("/api/pengaduan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, status: "baru" }),
      });
      if (res.ok) {
        setSukses(true);
        setForm(EMPTY);
        setErrors({});
      } else {
        setServerError("Gagal mengirim pesan. Silakan coba lagi.");
      }
    } catch {
      setServerError("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  if (sukses) {
    return (
      <div className="bg-white rounded-2xl p-10 border border-border text-center">
        <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-4" />
        <h2 className="text-xl font-bold text-foreground mb-2">Pesan Terkirim!</h2>
        <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
          Terima kasih telah menghubungi kami. Kami akan merespons pesan Anda dalam 2×24 jam kerja.
        </p>
        <button
          onClick={() => setSukses(false)}
          className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
        >
          Kirim Pesan Lain
        </button>
      </div>
    );
  }

  const inputCls = (field: keyof FormState) =>
    `w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? "border-red-400 focus:ring-red-100 focus:border-red-400"
        : "border-border focus:ring-primary/20 focus:border-primary"
    }`;

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-border">
      <h2 className="text-lg font-bold text-foreground mb-6">Kirim Pesan</h2>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Nama Lengkap <span className="text-accent">*</span>
            </label>
            <input
              type="text"
              value={form.nama}
              onChange={(e) => set("nama", e.target.value)}
              className={inputCls("nama")}
              placeholder="Nama Anda"
            />
            {errors.nama && <p className="mt-1 text-xs text-red-500">{errors.nama}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Email <span className="text-accent">*</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className={inputCls("email")}
              placeholder="email@contoh.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Nomor Telepon</label>
          <input
            type="tel"
            value={form.telepon}
            onChange={(e) => set("telepon", e.target.value)}
            className={inputCls("telepon")}
            placeholder="08xxxxxxxxxx"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Subjek <span className="text-accent">*</span>
          </label>
          <input
            type="text"
            value={form.subjek}
            onChange={(e) => set("subjek", e.target.value)}
            className={inputCls("subjek")}
            placeholder="Perihal pesan Anda"
          />
          {errors.subjek && <p className="mt-1 text-xs text-red-500">{errors.subjek}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Pesan <span className="text-accent">*</span>
          </label>
          <textarea
            rows={5}
            value={form.pesan}
            onChange={(e) => set("pesan", e.target.value)}
            className={`${inputCls("pesan")} resize-none`}
            placeholder="Tulis pesan Anda..."
          />
          {errors.pesan && <p className="mt-1 text-xs text-red-500">{errors.pesan}</p>}
          <p className="mt-1 text-xs text-muted-foreground text-right">{form.pesan.length} karakter</p>
        </div>

        {serverError && (
          <p className="text-sm text-red-500 bg-red-50 px-4 py-3 rounded-lg">{serverError}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-light disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="w-4 h-4" />
          {loading ? "Mengirim..." : "Kirim Pesan"}
        </button>
      </form>
    </div>
  );
}
