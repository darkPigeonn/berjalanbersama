"use client";

import { Heart, Instagram, MessageCircle, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-500 py-16 border-t border-white/5 text-left">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 text-left">
        {/* Brand */}
        <div className="col-span-2 space-y-6">
          <div className="flex items-center space-x-2 text-white">
            <Heart className="text-emerald-500 w-8 h-8 fill-current" />
            <span className="font-bold text-2xl tracking-tight">
              Berjalan Bersama
            </span>
          </div>
          <p className="max-w-sm leading-relaxed text-slate-400 text-left">
            Teman seperjalananmu menata kembali kepingan diri melalui psikologi
            dan pengalaman hidup yang nyata.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors text-white"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors text-white"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        {/* Layanan Links */}
        <div className="text-left">
          <h5 className="text-white font-bold mb-6">Layanan</h5>
          <ul className="space-y-4 text-sm text-left">
            <li>
              <a
                href="#layanan"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("layanan")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="hover:text-emerald-400 transition-colors"
              >
                Konseling Psikolog
              </a>
            </li>
            <li>
              <a
                href="#event"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("event")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="hover:text-emerald-400 transition-colors"
              >
                Selasar Diri (Event)
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Digital Product
              </a>
            </li>
          </ul>
        </div>

        {/* Kontak */}
        <div className="text-left">
          <h5 className="text-white font-bold mb-6">Kontak</h5>
          <ul className="space-y-4 text-sm leading-relaxed text-left">
            <li className="flex items-start space-x-3 italic text-left">
              <MapPin
                size={16}
                className="text-emerald-500 shrink-0 mt-1"
              />
              <span>
                Desa Girikerto, Kec. Sine, Kabupaten Ngawi, Jawa Timur
              </span>
            </li>
            <li className="flex items-center space-x-3 text-left">
              <MessageCircle
                size={16}
                className="text-emerald-500 shrink-0"
              />
              <span>+62 812-3456-7890</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-[10px] uppercase tracking-[0.2em]">
        <p>
          &copy; {new Date().getFullYear()} BerjalanBersama.com — Sinergi
          Pengalaman & Ilmu.
        </p>
      </div>
    </footer>
  );
}
