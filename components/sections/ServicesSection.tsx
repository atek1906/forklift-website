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
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = [
  Cog,
  Gauge,
  Droplets,
  ShieldCheck,
  BatteryCharging,
  Fuel,
  Link,
  CircleDot,
];

export function ServicesSection() {
  return (
    <section id="kategori" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Kategori sparepart"
          title="Kategori part HELI untuk maintenance dan replacement"
          description="Pilih kategori sesuai sistem forklift, lalu kirim model atau part number agar tim kami bantu cek kecocokan."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partCategories.map((category, index) => {
            const Icon = icons[index];
            return (
              <Card key={category.name} className="p-6 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 grid size-12 place-items-center rounded-lg bg-amber-100 text-red-700">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-950">{category.name}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{category.description}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
