import { MessageCircle } from "lucide-react";
import { parts } from "@/data/parts";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProductsSection() {
  return (
    <section id="produk" className="bg-white py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Product showcase"
            title="Sparepart HELI yang sering dicari"
            description="Stok, model kompatibel, dan status dapat diperbarui dari file data."
          />
          <a
            href="#kontak"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-red-600 transition hover:text-zinc-950"
          >
            Tanya via WhatsApp <MessageCircle size={15} />
          </a>
        </div>
        <div className="mt-14 grid gap-px bg-zinc-200 md:grid-cols-2 xl:grid-cols-4">
          {parts.map((part, index) => (
            <div key={part.name} className="flex flex-col bg-white">
              <div className="bg-zinc-950 p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  HELI PART {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mt-4 flex items-end justify-between">
                  <span className="text-2xl font-black text-white">HP</span>
                  <span
                    className={`rounded-sm px-2 py-1 text-xs font-bold ${
                      part.status === "Ready Stock"
                        ? "bg-green-600 text-white"
                        : "bg-zinc-700 text-zinc-300"
                    }`}
                  >
                    {part.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-red-600">
                  {part.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-zinc-950">{part.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-zinc-500">{part.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {part.compatibleModels.map((model) => (
                    <span
                      key={model}
                      className="rounded-sm border border-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-600"
                    >
                      {model}
                    </span>
                  ))}
                </div>
                <a
                  href="#kontak"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm border border-zinc-950 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-950 hover:text-white"
                >
                  <MessageCircle size={15} /> Tanya Part Ini
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
