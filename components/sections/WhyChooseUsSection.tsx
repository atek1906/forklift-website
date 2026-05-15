import { CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhyChooseUsSection() {
  return (
    <section className="bg-slate-950 py-20 text-white sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionHeader
            tone="dark"
            eyebrow="Kenapa memilih kami"
            title="Lebih yakin saat mencari part HELI yang tepat"
            description="Kami fokus pada kebutuhan replacement part HELI, sehingga proses cek model, pilihan kualitas, dan pengiriman bisa lebih terarah."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {site.reasons.map((reason) => (
              <div
                key={reason}
                className="flex items-start gap-4 rounded-lg border border-white/10 bg-white/[0.06] p-5"
              >
                <CheckCircle2 className="mt-1 shrink-0 text-amber-300" size={22} />
                <p className="font-semibold text-white">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
