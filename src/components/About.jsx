import Image from "next/image";

export default function About() {
  return (
    <section
      id="tentang"
      className="py-24 bg-white relative overflow-hidden text-left"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-emerald-50 rounded-[3rem] rotate-3 group-hover:rotate-1 transition-transform" />
            <div className="relative aspect-[4/5] bg-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100">
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000"
                alt="Tim Berjalan Bersama dalam sesi diskusi kolaboratif tentang kesehatan mental"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-8 text-left">
            <h2 className="text-emerald-600 font-bold uppercase text-sm tracking-[0.2em]">
              Kisah Kami
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight text-left">
              Sinergi Pengalaman Nyata & Ilmu Psikologi.
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed text-left">
              Berjalan Bersama adalah manifestasi dari perjalanan kami dalam
              memahami kompleksitas emosi manusia. Kami percaya bahwa setiap
              tantangan hidup adalah kesempatan untuk bertumbuh jika dibersamai
              dengan perspektif yang tepat.
            </p>
            <blockquote className="bg-emerald-50 p-8 rounded-3xl border-l-4 border-emerald-500 italic text-slate-700 shadow-sm leading-relaxed text-left">
              &ldquo;Kami menggabungkan perspektif praktis dalam menghadapi
              dinamika hidup dengan pendekatan klinis yang empatis, menciptakan
              ruang aman untuk pemulihan yang utuh.&rdquo;
            </blockquote>
            <p className="text-lg text-slate-600 leading-relaxed text-left">
              Di sini, Anda akan didampingi oleh sinergi unik: latar belakang
              praktisi yang memahami resiliensi di lapangan, dan keahlian
              Psikolog Klinis profesional (istri saya) yang mendalami mekanisme
              kesehatan mental. Bersama, kita akan menata kembali langkah untuk
              masa depan yang lebih tenang.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
