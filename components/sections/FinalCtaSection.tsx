import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function FinalCtaSection() {
  return (
    <section className="bg-red-600 py-20 text-white">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-200">
              Cek stok dan kompatibilitas
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Punya part number, foto part, atau nameplate forklift HELI?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-red-100">
              Kirim detailnya ke tim kami untuk dicek kecocokan model, pilihan original atau
              aftermarket, status stok, dan estimasi pengiriman.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="#kontak"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-white px-6 py-3 text-sm font-bold text-red-700 transition hover:bg-red-50"
            >
              <MessageCircle size={16} /> Konsultasi Sparepart
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
            >
              <Mail size={16} /> Email Part List
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
