"use client";

import {
  ShieldCheck,
  BookOpen,
  Coffee,
  Video,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    title: "Konseling Privat",
    desc: "Sesi deep-talk 1-on-1 bersama Psikolog Profesional untuk membantumu memetakan solusi masalah hidup.",
    icon: <ShieldCheck className="w-8 h-8" />,
    tag: "Terlaris",
    price: "Rp 150rb / Sesi",
  },
  {
    title: "Digital Workbook",
    desc: "E-book interaktif berisi panduan harian untuk melatih resiliensi dan pengelolaan emosi secara mandiri.",
    icon: <BookOpen className="w-8 h-8" />,
    tag: "Best Value",
    price: "Rp 49rb",
  },
  {
    title: "Corporate Wellness",
    desc: "Program kesehatan mental untuk tim organisasi agar tetap produktif tanpa mengalami burnout.",
    icon: <Coffee className="w-8 h-8" />,
    tag: "Untuk Bisnis",
    price: "Kontak Kami",
  },
  {
    title: "Kelas Online",
    desc: "Webinar eksklusif membahas topik Inner Child, Career Anxiety, hingga Self-Love.",
    icon: <Video className="w-8 h-8" />,
    tag: "Batch Terbatas",
    price: "Mulai Rp 75rb",
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16 space-y-4">
        <h2 className="text-emerald-600 font-bold uppercase tracking-widest text-sm">
          Pilih Langkahmu
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-slate-900">
          Ekosistem Pendampingan Kami
        </h3>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((s, i) => (
          <div
            key={i}
            className="group bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-900/5 transition-all flex flex-col h-full text-left"
          >
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              {s.icon}
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-tighter bg-emerald-100 text-emerald-800 px-2 py-1 rounded">
                {s.tag}
              </span>
              <span className="text-xs font-bold text-slate-400">
                {s.price}
              </span>
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">
              {s.title}
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">
              {s.desc}
            </p>
            <a
              href="#daftar"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("daftar")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center text-emerald-700 font-bold group-hover:translate-x-2 transition-transform cursor-pointer"
            >
              Ambil Layanan <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
