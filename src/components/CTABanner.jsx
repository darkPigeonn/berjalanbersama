"use client";

export default function CTABanner() {
  return (
    <section className="py-24 bg-emerald-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-white gap-8 relative z-10 text-left">
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-3xl font-bold text-left">
            Butuh Konsultasi Mendesak?
          </h4>
          <p className="text-emerald-200 text-left">
            Sampaikan kondisi mentalmu hari ini, admin kami akan membantu
            mencarikan jadwal konseling online tercepat.
          </p>
        </div>
        <a
          href="#daftar"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("daftar")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="bg-emerald-400 text-emerald-950 px-10 py-5 rounded-2xl font-black text-xl hover:bg-emerald-300 transition-all shadow-xl shadow-emerald-950/20 shrink-0"
        >
          Chat Psikolog Kami
        </a>
      </div>
    </section>
  );
}
