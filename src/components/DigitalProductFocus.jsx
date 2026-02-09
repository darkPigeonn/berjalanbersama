"use client";

import { BookOpen, CheckCircle2, Zap } from "lucide-react";

export default function DigitalProductFocus() {
  return (
    <section className="py-24 bg-white overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-emerald-900 rounded-[3rem] p-8 md:p-20 text-white relative flex flex-col lg:flex-row items-center gap-16 shadow-2xl">
          {/* Decorative Icon */}
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <BookOpen size={200} />
          </div>

          {/* Content */}
          <div className="flex-1 space-y-8 relative z-10 text-left">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold uppercase text-xs">
              <Zap size={16} />
              <span>Digital Assets</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-left">
              Workbook: <br /> &ldquo;7 Hari Menemukan Resiliensi&rdquo;
            </h2>
            <p className="text-emerald-100 text-lg leading-relaxed text-left">
              Dirancang berdasarkan metodologi psikologis terapan untuk membantu
              Anda menavigasi masa sulit secara mandiri melalui refleksi harian
              yang terstruktur.
            </p>
            <ul className="space-y-4">
              {[
                "Panduan praktis langkah-demi-langkah",
                "Worksheet refleksi psikologis",
                "Audio Meditasi eksklusif",
                "Akses Komunitas Online",
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 flex items-center space-x-6">
              <button
                onClick={() =>
                  document
                    .getElementById("daftar")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-white text-emerald-900 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-50 transition-all"
              >
                Beli Sekarang - Rp 49rb
              </button>
              <span className="text-sm italic text-emerald-300">
                Tersedia dalam format PDF & Notion
              </span>
            </div>
          </div>

          {/* Preview Card */}
          <div className="flex-1 w-full max-w-sm">
            <div className="aspect-[3/4] bg-emerald-800 border-8 border-emerald-700 rounded-3xl shadow-inner flex items-center justify-center relative overflow-hidden group">
              <div className="p-8 text-center space-y-4">
                <BookOpen size={64} className="mx-auto text-emerald-400" />
                <p className="font-bold text-2xl">
                  Workbook <br /> Berjalan Bersama
                </p>
                <div className="h-1 w-12 bg-emerald-400 mx-auto" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 opacity-40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
