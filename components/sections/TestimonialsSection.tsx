import { Quote } from "lucide-react";
import { site } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Testimonial"
          title="Dipercaya tim operasional yang butuh kepastian"
          description="Contoh pengalaman pelanggan dari industri warehouse, manufaktur, dan logistik."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {site.testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
              <Quote className="text-amber-500" size={30} />
              <p className="mt-6 text-base leading-8 text-slate-700">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="mt-8 border-t border-slate-200 pt-5">
                <p className="font-bold text-slate-950">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
