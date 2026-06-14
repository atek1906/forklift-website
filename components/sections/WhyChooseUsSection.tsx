import { Check } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhyChooseUsSection() {
  return (
    <section className="bg-zinc-950 py-24 text-white">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <SectionHeader
            tone="dark"
            eyebrow="Kenapa memilih kami"
            title="Lebih yakin saat mencari part HELI yang tepat"
            description="Kami fokus pada kebutuhan replacement part HELI, sehingga proses cek model, pilihan kualitas, dan pengiriman bisa lebih terarah."
          />
          <div className="space-y-2">
            {site.reasons.map((reason) => (
              <div
                key={reason}
                className="flex items-center gap-4 border border-white/10 px-5 py-4"
              >
                <div className="grid size-7 shrink-0 place-items-center rounded-sm bg-red-600">
                  <Check size={14} className="text-white" />
                </div>
                <p className="font-medium text-white">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
