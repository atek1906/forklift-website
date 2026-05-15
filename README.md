# HELI Forklift Parts Indonesia

Website katalog B2B untuk penjualan sparepart forklift HELI. Landing page ini fokus pada kebutuhan maintenance, repair, dan replacement part untuk owner forklift HELI, warehouse, pabrik, workshop forklift, procurement perusahaan, serta dealer/service partner.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
- Static content via `data/site.ts`
- Static sparepart catalog via `data/parts.ts`

## Menjalankan Project

Install dependencies:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Buka `http://localhost:3000` di browser.

## Quality Check

Lint:

```bash
npm run lint
```

Production build:

```bash
npm run build
```

## Struktur

```txt
app/
  globals.css
  layout.tsx
  page.tsx
components/
  sections/
  ui/
data/
  parts.ts
  site.ts
```

## Edit Konten

- Brand, kontak, trust signal, alasan beli, proses order, dan testimonial berada di `data/site.ts`.
- Kategori sparepart dan product dummy berada di `data/parts.ts`.
- Search/filter saat ini berjalan client-side dari data dummy tanpa backend atau database.
