"use client";

import { useState } from "react";
import {
  Award,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    nama: "",
    whatsapp: "",
    layanan: "Selasar Diri (Retret)",
    pesan: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => setIsSubmitted(true), 800);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">
          Data Diterima!
        </h3>
        <p className="text-slate-600 leading-relaxed">
          Admin Berjalan Bersama akan segera menghubungimu via WhatsApp untuk
          konfirmasi detail {formData.layanan}.
        </p>
        <button
          onClick={() =>
            window.open(
              `https://wa.me/6281234567890?text=Halo admin, saya ${formData.nama} ingin konfirmasi pendaftaran ${formData.layanan}.`
            )
          }
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 shadow-lg shadow-emerald-200"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Hubungi Via WhatsApp</span>
        </button>
      </div>
    );
  }

  return (
    <div
      id="daftar"
      className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 text-left"
    >
      <div className="flex items-center space-x-3 mb-8">
        <Award className="text-emerald-600 w-8 h-8" />
        <h3 className="text-2xl font-bold text-slate-900 leading-none">
          Ambil Peranmu
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-left">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">
              WhatsApp
            </label>
            <input
              type="tel"
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              value={formData.whatsapp}
              onChange={(e) =>
                setFormData({ ...formData, whatsapp: e.target.value })
              }
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">
            Pilih Program
          </label>
          <select
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none"
            value={formData.layanan}
            onChange={(e) =>
              setFormData({ ...formData, layanan: e.target.value })
            }
          >
            <option>Selasar Diri (Retret Offline)</option>
            <option>Konseling Privat (Psikolog)</option>
            <option>Pembelian Digital Workbook</option>
            <option>Corporate Wellness Program</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">
            Pesan Tambahan
          </label>
          <textarea
            rows="3"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            placeholder="Ada yang ingin diceritakan?"
            value={formData.pesan}
            onChange={(e) =>
              setFormData({ ...formData, pesan: e.target.value })
            }
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center group shadow-lg shadow-emerald-200"
        >
          Daftar Sekarang
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
}
