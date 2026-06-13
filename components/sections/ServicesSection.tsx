import {
  BatteryCharging,
  CircleDot,
  Cog,
  Droplets,
  Fuel,
  Gauge,
  Link,
  ShieldCheck,
} from "lucide-react";
import { partCategories } from "@/data/parts";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = [Cog, Gauge, Droplets, ShieldCheck, BatteryCharging, Fuel, Link, CircleDot];

export function ServicesSection() {
  return (
    <section id="kategori" className="bg-zinc-50 py-24">
      <Container>
        <SectionHeader
          eyebrow="Kategori sparepart"
          title="Kategori part HELI untuk maintenance dan replacement"
          description="Pilih kategori sesuai sistem forklift, lalu kirim model atau part number agar tim kami bantu cek kecocokan."
        />
        <div className="mt-14 grid gap-px bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
          {partCategories.map((category, index) => {
            const Icon = icons[index];
            return (
              <div
                key={category.name}
                className="group bg-white p-6 transition hover:bg-zinc-950"
              >
                <div className="mb-5 grid size-10 place-items-center rounded-sm bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-zinc-950 transition group-hover:text-white">
                  {category.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-500 transition group-hover:text-zinc-400">
                  {category.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
