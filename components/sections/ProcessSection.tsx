import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProcessSection() {
  return (
    <section id="cara-order" className="bg-white py-24">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Cara order"
          title="Cek sparepart HELI lebih cepat dengan data unit yang tepat"
          description="Semakin lengkap informasi model dan part number, semakin cepat tim kami memastikan kompatibilitas dan stok."
        />
        <div className="mt-14 grid gap-px bg-zinc-200 md:grid-cols-5">
          {site.process.map((step, index) => (
            <div key={step.title} className="bg-white p-6">
              <span className="text-4xl font-black text-zinc-100">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-base font-bold text-zinc-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-500">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
