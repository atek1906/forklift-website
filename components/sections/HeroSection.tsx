import { ArrowRight, CheckCircle2, Menu, PhoneCall, Search } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.9)),radial-gradient(circle_at_76%_18%,rgba(220,38,38,0.24),transparent_30%),radial-gradient(circle_at_88%_45%,rgba(245,158,11,0.26),transparent_34%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950 to-transparent" />
      <Container className="relative">
        <nav className="flex items-center justify-between py-5">
          <a href="#" className="flex items-center gap-3" aria-label={site.brand.name}>
            <span className="grid size-11 place-items-center rounded-lg bg-red-600 font-black text-white">
              HP
            </span>
            <span>
              <span className="block text-base font-bold">{site.brand.name}</span>
              <span className="block text-xs text-slate-300">HELI Forklift Parts</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-200 transition hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#kontak"
            className="hidden rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:border-amber-300 hover:text-amber-300 sm:inline-flex"
          >
            WhatsApp Sales
          </a>
          <button
            className="grid size-11 place-items-center rounded-lg border border-white/15 text-white lg:hidden"
            aria-label="Buka navigasi"
          >
            <Menu size={22} />
          </button>
        </nav>

        <div className="grid min-h-[760px] items-center gap-12 pb-20 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:pb-28 lg:pt-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-200">
              <CheckCircle2 size={16} />
              {site.brand.tagline}
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Sparepart Forklift HELI Original & Aftermarket Berkualitas
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Temukan kebutuhan sparepart forklift HELI untuk maintenance,
              perbaikan, dan operasional harian dengan proses cepat dan
              konsultasi teknis.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="#kontak" className="gap-2">
                Konsultasi Sparepart <ArrowRight size={18} />
              </Button>
              <Button href="#cari-part" variant="secondary" className="gap-2">
                <Search size={18} /> Cek Ketersediaan Part
              </Button>
            </div>
            <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-300 sm:flex-row sm:items-center">
              <span className="inline-flex items-center gap-2">
                <PhoneCall size={18} className="text-amber-300" />
                WhatsApp: {site.contact.whatsapp}
              </span>
              <span className="hidden h-5 w-px bg-white/15 sm:block" />
              <span>Bantu cek part dari model, nameplate, atau part number.</span>
            </div>
          </div>

          <div className="relative min-h-[440px]">
            <div className="absolute inset-0 rounded-lg border border-white/10 bg-white/8 shadow-2xl backdrop-blur" />
            <div className="absolute inset-5 overflow-hidden rounded-lg bg-[linear-gradient(160deg,#111827,#1f2937_48%,#dc2626_49%,#f59e0b_64%,#111827_65%)]">
              <div className="absolute inset-x-0 top-0 h-28 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.12)_0_1px,transparent_1px_78px)]" />
              <div className="absolute bottom-0 left-0 right-0 h-28 bg-slate-900" />
              <div className="absolute bottom-20 left-8 right-8 grid grid-cols-3 gap-4">
                {["Filter", "Hydraulic", "Brake"].map((label) => (
                  <div key={label} className="rounded-lg border border-white/15 bg-slate-950/80 p-4 shadow-xl">
                    <div className="mb-4 h-12 rounded bg-amber-400/90" />
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-200">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="absolute left-8 top-10 rounded-lg border border-white/15 bg-slate-950/85 p-5 shadow-xl backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                  Part catalog
                </p>
                <p className="mt-3 text-3xl font-black text-white">HELI</p>
                <p className="mt-1 text-sm text-slate-300">CPCD30, CPD25, CPCD50</p>
              </div>
              <div className="absolute right-8 top-12 w-48 rounded-lg bg-white p-4 text-slate-950 shadow-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-600">
                  Ready stock
                </p>
                <p className="mt-2 text-lg font-black">Oil Filter HELI</p>
                <p className="mt-1 text-sm text-slate-600">Filter & Lubrication</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
