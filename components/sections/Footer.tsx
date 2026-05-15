import { partCategories } from "@/data/parts";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-lg bg-red-600 font-black text-white">
                HP
              </span>
              <div>
                <p className="font-bold">{site.brand.name}</p>
                <p className="text-sm text-slate-400">{site.brand.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Supplier sparepart forklift HELI untuk maintenance, repair, dan replacement part.
            </p>
          </div>
          <div>
            <p className="font-bold">Navigasi</p>
            <div className="mt-4 space-y-3">
              {site.nav.map((item) => (
                <a key={item.href} href={item.href} className="block text-sm text-slate-400 hover:text-amber-300">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold">Kategori</p>
            <div className="mt-4 space-y-3">
              {partCategories.slice(0, 5).map((category) => (
                <a
                  key={category.name}
                  href="#kategori"
                  className="block text-sm text-slate-400 hover:text-amber-300"
                >
                  {category.name}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold">Kontak</p>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <p>{site.contact.whatsapp}</p>
              <p>{site.contact.email}</p>
              <p>{site.contact.area}</p>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
          Copyright 2026 {site.brand.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
