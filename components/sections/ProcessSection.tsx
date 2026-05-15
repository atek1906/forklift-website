import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProcessSection() {
  return (
    <section id="cara-order" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Cara order"
          title="Cek sparepart HELI lebih cepat dengan data unit yang tepat"
          description="Semakin lengkap informasi model dan part number, semakin cepat tim kami memastikan kompatibilitas dan stok."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {site.process.map((step, index) => (
            <div key={step.title} className="relative rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <span className="grid size-11 place-items-center rounded-full bg-slate-950 text-sm font-black text-amber-300">
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
