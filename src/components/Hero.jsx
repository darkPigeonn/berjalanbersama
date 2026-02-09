"use client";

import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden text-left">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-900/80 to-slate-900/40 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070"
          alt="Pemandangan alam pegunungan sebagai latar belakang hero section Berjalan Bersama"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="max-w-3xl text-white space-y-8">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium uppercase tracking-wider">
              Pusat Pertumbuhan & Pemulihan Diri
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-bold leading-tight">
            Pulih Lebih <span className="text-emerald-400">Tenang</span>,{" "}
            <br />
            Tumbuh Lebih Kuat.
          </h1>

          <p className="text-lg md:text-2xl text-slate-200 leading-relaxed max-w-2xl">
            Kami menyediakan ruang aman untuk berdamai dengan masa lalu dan
            merancang masa depan melalui pendampingan psikologis profesional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#event"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("event")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center justify-center transition-all group shadow-lg shadow-emerald-900/20"
            >
              Ikuti Retret Selasar Diri
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#layanan"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("layanan")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center justify-center hover:bg-white/20 transition-all"
            >
              Layanan Lainnya
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
