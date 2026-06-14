import { partCategories } from "@/data/parts";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-zinc-950 py-16 text-white">
      <Container>
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-sm bg-red-600 text-xs font-black text-white">
                HP
              </span>
              <span className="text-sm font-semibold">{site.brand.shortName}</span>
            </div>
            <p className="mt-5 text-sm leading-7 text-zinc-500">
              Supplier sparepart forklift HELI untuk maintenance, repair, dan replacement part.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Navigasi
            </p>
            <div className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-zinc-500 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Kategori
            </p>
            <div className="mt-5 space-y-3">
              {partCategories.slice(0, 5).map((category) => (
                <a
                  key={category.name}
                  href="#kategori"
                  className="block text-sm text-zinc-500 transition hover:text-white"
                >
                  {category.name}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Kontak</p>
            <div className="mt-5 space-y-3 text-sm text-zinc-500">
              <p>{site.contact.whatsapp}</p>
              <p>{site.contact.email}</p>
              <p className="leading-6">{site.contact.area}</p>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-white/10 pt-6 text-xs text-zinc-600">
          &copy; 2026 {site.brand.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
