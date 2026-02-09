export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Berjalan Bersama",
    url: "https://berjalanbersama.com",
    logo: "https://berjalanbersama.com/og-image.jpg",
    description:
      "Pusat Pertumbuhan & Pemulihan Diri — pendampingan psikologis profesional melalui konseling, retret, dan workbook.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Desa Girikerto, Kec. Sine",
      addressLocality: "Ngawi",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+62-812-3456-7890",
      contactType: "customer service",
      availableLanguage: ["Indonesian"],
    },
    sameAs: [],
    offers: [
      {
        "@type": "Offer",
        name: "Konseling Privat",
        description:
          "Sesi deep-talk 1-on-1 bersama Psikolog Profesional untuk memetakan solusi masalah hidup.",
        price: "150000",
        priceCurrency: "IDR",
      },
      {
        "@type": "Offer",
        name: "Digital Workbook — 7 Hari Menemukan Resiliensi",
        description:
          "E-book interaktif berisi panduan harian untuk melatih resiliensi dan pengelolaan emosi.",
        price: "49000",
        priceCurrency: "IDR",
      },
      {
        "@type": "Offer",
        name: "Retret Selasar Diri — Girikerto, Ngawi",
        description:
          "Retret pemulihan diri eksklusif di lereng Lawu dengan pendampingan psikolog 24 jam.",
        price: "500000",
        priceCurrency: "IDR",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
