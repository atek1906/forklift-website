import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const inputClass =
  "mt-2 min-h-11 w-full rounded-sm border border-zinc-200 bg-white px-4 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950";

const contactItems = [
  { icon: Phone, label: "WhatsApp", getValue: (c: typeof site.contact) => c.whatsapp },
  { icon: Mail, label: "Email", getValue: (c: typeof site.contact) => c.email },
  { icon: MapPin, label: "Area layanan", getValue: (c: typeof site.contact) => c.area },
];

export function ContactSection() {
  return (
    <section id="kontak" className="bg-white py-24">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader
              eyebrow="Quotation sparepart"
              title="Kirim kebutuhan part HELI Anda"
              description="Tim kami akan cek kompatibilitas dan kirimkan penawaran sesuai model dan kebutuhan Anda."
            />
            <div className="mt-10 space-y-3">
              {contactItems.map(({ icon: Icon, label, getValue }) => (
                <div key={label} className="flex gap-4 border border-zinc-200 p-5">
                  <Icon className="mt-0.5 shrink-0 text-red-600" size={18} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      {label}
                    </p>
                    <p className="mt-1 text-sm text-zinc-950">{getValue(site.contact)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="border border-zinc-200 p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Nama
                <input className={inputClass} type="text" name="name" placeholder="Nama lengkap" />
              </label>
              <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Perusahaan
                <input
                  className={inputClass}
                  type="text"
                  name="company"
                  placeholder="Nama perusahaan"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Nomor WhatsApp
                <input className={inputClass} type="tel" name="whatsapp" placeholder="+62..." />
              </label>
              <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Model forklift HELI
                <input
                  className={inputClass}
                  type="text"
                  name="model"
                  placeholder="Contoh: CPCD30, CPD25"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Part yang dicari
                <input
                  className={inputClass}
                  type="text"
                  name="part"
                  placeholder="Contoh: oil filter, chain"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Part number jika ada
                <input
                  className={inputClass}
                  type="text"
                  name="partNumber"
                  placeholder="Contoh: H24C4-xxxxx"
                />
              </label>
            </div>
            <label className="mt-5 block text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Pesan
              <textarea
                className={`${inputClass} min-h-28 py-3`}
                name="message"
                placeholder="Tambahkan foto/nameplate lewat WhatsApp agar tim bisa cek kompatibilitas lebih cepat."
              />
            </label>
            <button
              type="submit"
              className="mt-6 w-full rounded-sm bg-zinc-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
            >
              Kirim Permintaan Quotation
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
