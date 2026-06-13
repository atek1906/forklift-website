import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TestimonialsSection() {
  return (
    <section className="bg-zinc-50 py-24">
      <Container>
        <SectionHeader
          eyebrow="Testimonial"
          title="Dipercaya tim operasional yang butuh kepastian"
          description="Pengalaman pelanggan dari industri warehouse, manufaktur, dan logistik."
        />
        <div className="mt-14 grid gap-px bg-zinc-200 lg:grid-cols-3">
          {site.testimonials.map((testimonial) => (
            <div key={testimonial.name} className="flex flex-col bg-white p-8">
              <p className="flex-1 text-base leading-8 text-zinc-700">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-8 border-t border-zinc-100 pt-6">
                <p className="font-bold text-zinc-950">{testimonial.name}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {testimonial.role} · {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
