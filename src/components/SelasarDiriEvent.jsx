"use client";

import Image from "next/image";

export default function SelasarDiriEvent() {
  return (
    <section
      id="event"
      className="py-24 bg-slate-900 text-white relative overflow-hidden text-left"
    >
      {/* Background Image */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <Image
          src="https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?auto=format&fit=crop&q=80&w=1000"
          alt="Suasana alam Girikerto Ngawi"
          fill
          className="object-cover"
          sizes="50vw"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
        {/* Info */}
        <div className="space-y-8 text-left">
          <div className="inline-block bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            Eksklusif Batch #1
          </div>
          <h2 className="text-5xl font-bold leading-tight text-left">
            Retret Selasar Diri: <br /> Girikerto, Ngawi
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed italic text-left">
            &ldquo;Tempat di mana ketenangan alam lereng Lawu menjadi saksi bagi
            setiap proses pemulihan.&rdquo;
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4 border-y border-white/10 py-8">
            <div className="space-y-1 text-left">
              <p className="text-emerald-400 font-bold uppercase text-[10px] tracking-widest">
                Kapan
              </p>
              <p className="text-sm font-medium">Coming Soon 2026</p>
            </div>
            <div className="space-y-1 text-left">
              <p className="text-emerald-400 font-bold uppercase text-[10px] tracking-widest">
                Kapasitas
              </p>
              <p className="text-sm font-medium">Hanya 20 Peserta</p>
            </div>
          </div>

          <div className="pt-4 flex items-baseline space-x-4">
            <span className="text-5xl font-bold text-emerald-400">
              Rp 500rb
            </span>
            <span className="text-slate-500 line-through text-xl">
              Rp 1.5jt
            </span>
          </div>

          <a
            href="#daftar"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("daftar")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block bg-white text-emerald-900 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-100 transition-all"
          >
            Amankan Kursi (Sisa 8 Slot)
          </a>
        </div>

        {/* Image */}
        <div className="relative group">
          <div className="rounded-[3rem] overflow-hidden rotate-2 group-hover:rotate-0 transition-transform duration-500 shadow-2xl border-4 border-white/10 aspect-square md:aspect-[4/5] relative">
            <Image
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000"
              alt="Pemandangan pegunungan Ngawi untuk retret Selasar Diri Berjalan Bersama"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-emerald-600 p-8 rounded-3xl shadow-2xl max-w-xs -rotate-2 text-left">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-200 mb-2 text-left">
              Fasilitas Lengkap
            </p>
            <p className="text-xs opacity-90 leading-relaxed text-left">
              Penginapan nyaman, makan khas desa, materi workshop, dan
              pendampingan psikolog 24 jam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
