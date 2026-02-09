"use client";

import { useState, useEffect } from "react";
import { Heart, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Tentang", href: "#tentang", id: "tentang" },
  { name: "Layanan", href: "#layanan", id: "layanan" },
  { name: "Retret", href: "#event", id: "event" },
  { name: "Testimoni", href: "#testimoni", id: "testimoni" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["tentang", "layanan", "event", "testimoni"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + height
          ) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      window.scrollTo({
        top: elem.offsetTop - 80,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
            <Heart className="text-white w-6 h-6 fill-current" />
          </div>
          <span
            className={`font-bold text-xl tracking-tight ${
              isScrolled ? "text-slate-800" : "text-white"
            }`}
          >
            Berjalan Bersama
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`font-medium transition-colors relative py-1 ${
                isScrolled
                  ? activeSection === link.id
                    ? "text-emerald-600"
                    : "text-slate-600 hover:text-emerald-600"
                  : activeSection === link.id
                    ? "text-white"
                    : "text-white/80 hover:text-white"
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 rounded-full" />
              )}
            </a>
          ))}
          <a
            href="#daftar"
            onClick={(e) => handleNavClick(e, "#daftar")}
            className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-200"
          >
            Mulai Perjalanan
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? "text-slate-800" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-slate-800" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl p-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-medium py-2 text-lg ${
                activeSection === link.id
                  ? "text-emerald-600"
                  : "text-slate-600"
              }`}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#daftar"
            className="bg-emerald-600 text-white text-center py-3 rounded-xl font-bold"
            onClick={(e) => handleNavClick(e, "#daftar")}
          >
            Daftar Sekarang
          </a>
        </div>
      )}
    </nav>
  );
}
