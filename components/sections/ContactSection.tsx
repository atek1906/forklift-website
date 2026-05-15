import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const inputClass =
  "mt-2 min-h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-100";

export function ContactSection() {
  return (
    <section id="kontak" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader
              eyebrow="Quotation sparepart"
              title="Kirim kebutuhan part HELI Anda"
              description="Form ini masih statis untuk tahap katalog. Integrasi WhatsApp, email, atau CRM bisa ditambahkan pada tahap berikutnya."
            />
            <div className="mt-8 space-y-4">
              <div className="flex gap-4 rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <Phone className="mt-1 text-red-700" size={22} />
                <div>
                  <p className="font-bold text-slate-950">WhatsApp</p>
                  <p className="mt-1 text-sm text-slate-600">{site.contact.whatsapp}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <Mail className="mt-1 text-red-700" size={22} />
                <div>
                  <p className="font-bold text-slate-950">Email</p>
                  <p className="mt-1 text-sm text-slate-600">{site.contact.email}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <MapPin className="mt-1 text-red-700" size={22} />
                <div>
                  <p className="font-bold text-slate-950">Area layanan</p>
                  <p className="mt-1 text-sm text-slate-600">{site.contact.area}</p>
                </div>
              </div>
            </div>
          </div>

          <form className="rounded-lg bg-white p-6 shadow-xl ring-1 ring-slate-200 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-slate-800">
                Nama
                <input className={inputClass} type="text" name="name" placeholder="Nama lengkap" />
              </label>
              <label className="text-sm font-bold text-slate-800">
                Perusahaan
                <input className={inputClass} type="text" name="company" placeholder="Nama perusahaan" />
              </label>
              <label className="text-sm font-bold text-slate-800">
                Nomor WhatsApp
                <input className={inputClass} type="tel" name="whatsapp" placeholder="+62..." />
              </label>
              <label className="text-sm font-bold text-slate-800">
                Model forklift HELI
                <input className={inputClass} type="text" name="model" placeholder="Contoh: CPCD30, CPD25" />
              </label>
              <label className="text-sm font-bold text-slate-800">
                Part yang dicari
                <input className={inputClass} type="text" name="part" placeholder="Contoh: oil filter, chain" />
              </label>
              <label className="text-sm font-bold text-slate-800">
                Part number jika ada
                <input className={inputClass} type="text" name="partNumber" placeholder="Contoh: H24C4-xxxxx" />
              </label>
            </div>
            <label className="mt-5 block text-sm font-bold text-slate-800">
              Pesan
              <textarea
                className={`${inputClass} min-h-36 py-3`}
                name="message"
                placeholder="Tambahkan foto/nameplate lewat WhatsApp agar tim bisa cek kompatibilitas lebih cepat."
              />
            </label>
            <Button href="#" variant="dark" className="mt-6 w-full">
              Kirim Permintaan Quotation
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
