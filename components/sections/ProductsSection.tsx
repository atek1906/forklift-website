import { MessageCircle } from "lucide-react";
import { parts } from "@/data/parts";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProductsSection() {
  return (
    <section id="produk" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Product showcase"
            title="Sparepart HELI yang sering dicari"
            description="Data berikut dummy untuk katalog awal. Stok, model kompatibel, dan status bisa diganti dari file data."
          />
          <a
            href="#kontak"
            className="inline-flex items-center gap-2 text-sm font-bold text-red-700 transition hover:text-slate-950"
          >
            Tanya via WhatsApp <MessageCircle size={18} />
          </a>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {parts.map((part, index) => (
            <Card key={part.name} className="overflow-hidden">
              <div className="h-36 bg-slate-950 p-5">
                <div className="flex h-full flex-col justify-between rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(220,38,38,0.95),rgba(245,158,11,0.75)_46%,rgba(15,23,42,0.9)_47%)] p-4 text-white">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                    HELI PART 0{index + 1}
                  </span>
                  <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-950">
                    {part.status}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm font-bold text-red-700">{part.category}</p>
                <h3 className="mt-2 text-xl font-bold text-slate-950">{part.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{part.description}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  Cocok untuk
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {part.compatibleModels.map((model) => (
                    <span key={model} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                      {model}
                    </span>
                  ))}
                </div>
                <a
                  href="#kontak"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Tanya Part Ini <MessageCircle size={16} />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
