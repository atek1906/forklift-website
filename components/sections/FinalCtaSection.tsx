import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCtaSection() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <Container>
        <div className="rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(220,38,38,0.2),rgba(245,158,11,0.16),rgba(255,255,255,0.06))] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-300">
              Cek stok dan kompatibilitas
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Punya part number, foto part, atau nameplate forklift HELI?
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Kirim detailnya ke tim kami untuk dicek kecocokan model, pilihan
              original atau aftermarket, status stok, dan estimasi pengiriman.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row lg:mt-0">
            <Button href="#kontak" className="gap-2">
              <MessageCircle size={18} /> Konsultasi Sparepart
            </Button>
            <Button href={`mailto:${site.contact.email}`} variant="secondary" className="gap-2">
              <Mail size={18} /> Email Part List
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
