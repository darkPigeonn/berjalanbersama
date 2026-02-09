# Changelog

## [1.1.0] — 2026-02-09 10:45 WIB

### Added — SEO Optimization
- **Enhanced metadata** in `layout.js` — Open Graph (og:image, og:locale, og:type), Twitter Card (summary_large_image), keywords, authors, canonical URL, and googleBot directives.
- **`sitemap.js`** — auto-generated `/sitemap.xml` with all section anchors and priority weights.
- **`robots.js`** — auto-generated `/robots.txt` allowing all crawlers with sitemap reference.
- **`JsonLd` component** — Organization + Offers structured data (schema.org) for rich search results.
- **Next.js `<Image>` migration** — replaced all `<img>` tags in `Hero`, `About`, and `SelasarDiriEvent` with optimized `next/image` (`fill`, `priority`, `sizes` attributes).
- **`next.config.mjs`** — configured `images.remotePatterns` for `images.unsplash.com`.

### Changed
- `About` blockquote now uses semantic `<blockquote>` tag instead of `<div>`.
- Improved `alt` text descriptions on all images for accessibility & image SEO.

---

## [1.0.0] — 2026-02-09 10:15 WIB

### Added
- **Next.js project initialization** — scaffolded with App Router, Tailwind CSS v4, and `src/` directory structure.
- **Component-based architecture** — broke down monolithic React code into modular components:
  - `Navbar` — sticky navigation with scroll-aware styling & mobile menu.
  - `Hero` — full-height hero section with CTA buttons.
  - `About` — company story section with image & quote.
  - `Services` — 4-card service grid (Konseling, Workbook, Corporate, Kelas Online).
  - `DigitalProductFocus` — featured digital product (Workbook "7 Hari Menemukan Resiliensi").
  - `SelasarDiriEvent` — retreat event details (Girikerto, Ngawi).
  - `Testimonials` — 3-card testimonial grid with star ratings.
  - `FAQ` — accordion-style frequently asked questions.
  - `CTABanner` — urgent consultation call-to-action banner.
  - `RegistrationForm` — interactive form with WhatsApp integration.
  - `RegistrationSection` — wrapper section combining stats & registration form.
  - `Footer` — site footer with links, social media, and contact info.
- **Root layout** — configured with Geist font, Indonesian lang attribute, and SEO metadata.
- **Global CSS** — Tailwind CSS import with smooth scroll and emerald selection styling.
- Installed `lucide-react` for icon components.
