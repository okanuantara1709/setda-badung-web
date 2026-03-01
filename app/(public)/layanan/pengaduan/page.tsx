"use client";

import Link from "next/link";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";


export default function PengaduanPage() {
  const [loading, setLoading] = useState(false);
  const [sukses, setSukses] = useState(false);
  const [form, setForm] = useState({ nama: "", email: "", telepon: "", subjek: "", pesan: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/pengaduan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSukses(true);
        setForm({ nama: "", email: "", telepon: "", subjek: "", pesan: "" });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-muted">
      <div className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <Link href="/layanan" className="hover:text-white transition-colors">Layanan</Link>
            <span>/</span>
            <span>Pengaduan</span>
          </div>
          <h1 className="text-3xl font-bold">Layanan Pengaduan</h1>
          <p className="text-white/70 mt-2">Sampaikan pengaduan, saran, atau pertanyaan Anda kepada kami</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {sukses ? (
              <div className="bg-white rounded-2xl p-10 border border-border text-center">
                <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="text-xl font-bold text-foreground mb-2">Pengaduan Terkirim!</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Terima kasih. Pengaduan Anda telah kami terima dan akan ditindaklanjuti dalam 3×24 jam kerja.
                </p>
                <button
                  onClick={() => setSukses(false)}
                  className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
                >
                  Kirim Pengaduan Lain
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-border">
                <h2 className="text-lg font-bold text-foreground mb-6">Form Pengaduan</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Nama Lengkap <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={form.nama}
                        onChange={(e) => setForm({ ...form, nama: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="Nama Anda"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="email@contoh.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Nomor Telepon</label>
                    <input
                      type="tel"
                      value={form.telepon}
                      onChange={(e) => setForm({ ...form, telepon: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Subjek Pengaduan <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subjek}
                      onChange={(e) => setForm({ ...form, subjek: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Subjek pengaduan Anda"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Isi Pengaduan <span className="text-accent">*</span>
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={form.pesan}
                      onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder="Tulis pengaduan, saran, atau pertanyaan Anda secara lengkap..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-light disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    {loading ? "Mengirim..." : "Kirim Pengaduan"}
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-xl p-5 border border-border">
              <h3 className="font-bold text-foreground mb-3">Kanal Pengaduan Lain</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">SP4N-LAPOR</p>
                  <a href="https://www.lapor.go.id" target="_blank" rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline">
                    www.lapor.go.id
                  </a>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                  <a href="mailto:humas.setda@badungkab.go.id" className="text-sm text-primary hover:underline">
                    humas.setda@badungkab.go.id
                  </a>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Telepon</p>
                  <p className="text-sm text-foreground">0361 419888</p>
                </div>
              </div>
            </div>

            <div className="bg-primary-lighter rounded-xl p-5 border border-primary/10">
              <h3 className="font-bold text-primary mb-2">Alur Pengaduan</h3>
              <ol className="space-y-2">
                {["Isi form pengaduan", "Verifikasi & pencatatan (1×24 jam)", "Disposisi ke unit terkait", "Tindak lanjut & penyelesaian", "Notifikasi hasil kepada pelapor"].map((step, i) => (
                  <li key={i} className="flex gap-2 text-sm text-foreground">
                    <span className="shrink-0 w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
