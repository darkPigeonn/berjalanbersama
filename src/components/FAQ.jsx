"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Siapa psikolog yang mendampingi?",
    a: "Seorang Psikolog Klinis profesional (M.Psi., Psikolog) yang berfokus pada kesehatan mental dewasa muda, resiliensi, dan pemulihan diri.",
  },
  {
    q: "Apakah ada program cicilan?",
    a: "Untuk program Retret Selasar Diri, kamu bisa melakukan DP 50% terlebih dahulu untuk mengamankan slot.",
  },
  {
    q: "Bagaimana cara kerja sesi konseling online?",
    a: "Sesi dilakukan via video konferensi selama 60 menit. Jadwal bisa kamu atur setelah melakukan konfirmasi pendaftaran via WhatsApp.",
  },
  {
    q: "Apakah Workbook '7 Hari' bisa dicetak?",
    a: "Tentu. Workbook kami didesain high-quality sehingga nyaman untuk dicetak agar kamu bisa menulis jurnal secara fisik.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-24 bg-white text-left" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-emerald-600 font-bold uppercase text-sm tracking-widest">
            Bantuan
          </h2>
          <h3 className="text-4xl font-bold text-slate-900 leading-tight">
            Pertanyaan Populer
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="border border-slate-100 rounded-2xl overflow-hidden transition-all shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-800 leading-tight">
                  {f.q}
                </span>
                {openIndex === i ? (
                  <Minus size={20} className="text-emerald-600 shrink-0 ml-4" />
                ) : (
                  <Plus size={20} className="text-emerald-600 shrink-0 ml-4" />
                )}
              </button>
              {openIndex === i && (
                <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 text-left">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
