import { ArrowRight, Menu, PhoneCall } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const catalogModels = [
  { model: "CPCD30", label: "3 Ton Diesel", tags: ["Engine", "Hydraulic", "Brake"] },
  { model: "CPD25", label: "2.5 Ton Electric", tags: ["Electrical", "Mast", "Transmission"] },
  { model: "CPCD50", label: "5 Ton Diesel", tags: ["Engine", "Hydraulic", "Filter"] },
  { model: "CPCD35", label: "3.5 Ton Diesel", tags: ["Brake", "Tire", "Engine"] },
];

export function HeroSection() {
  return (
    <header className="bg-zinc-950 text-white">
      <Container>
        <nav className="flex items-center justify-between py-5">
          <a href="#" className="flex items-center gap-3" aria-label={site.brand.name}>
            <span className="grid size-9 place-items-center rounded-sm bg-red-600 text-xs font-black text-white">
              HP
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:block">
              {site.brand.name}
            </span>
          </a>
          <div className="hidden items-center gap-8 lg:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-400 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#kontak"
            className="hidden rounded-sm border border-white/20 px-4 py-2 text-sm text-white transition hover:border-white sm:inline-flex"
          >
            Hubungi Sales
          </a>
          <button
            className="grid size-10 place-items-center text-zinc-400 lg:hidden"
            aria-label="Buka navigasi"
          >
            <Menu size={22} />
          </button>
        </nav>
      </Container>

      <div className="border-y border-white/10">
        <Container>
          <div className="grid min-h-[600px] gap-16 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-red-500">
                {site.brand.tagline}
              </p>
              <h1 className="text-5xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
                Sparepart Forklift HELI Original &amp; Aftermarket
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
                Supplier sparepart HELI untuk maintenance, perbaikan, dan operasional harian.
                Cek kompatibilitas dan kirim ke seluruh Indonesia.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href="#kontak" variant="primary" className="gap-2">
                  Konsultasi Sparepart <ArrowRight size={15} />
                </Button>
                <Button href="#cari-part" variant="secondary">
                  Cek Ketersediaan Part
                </Button>
              </div>
              <p className="mt-8 flex items-center gap-2 text-sm text-zinc-500">
                <PhoneCall size={14} className="text-red-500" />
                WhatsApp: {site.contact.whatsapp}
              </p>
            </div>

            <div className="rounded-sm border border-white/10 p-8">
              <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-red-500">
                Katalog Part HELI
              </p>
              {catalogModels.map((item, i) => (
                <div
                  key={item.model}
                  className={`flex items-center justify-between py-5 ${
                    i < catalogModels.length - 1 ? "border-b border-white/10" : ""
                  }`}
                >
                  <div>
                    <p className="font-bold text-white">{item.model}</p>
                    <p className="mt-0.5 text-sm text-zinc-500">{item.label}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm bg-white/[0.07] px-2 py-1 text-xs text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <p className="mt-6 text-xs text-zinc-600">
                8 kategori · OEM &amp; aftermarket · Pengiriman nasional
              </p>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
