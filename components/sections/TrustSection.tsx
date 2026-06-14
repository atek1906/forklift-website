import { BadgeCheck, MapPin, PackageCheck, Wrench } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";

const icons = [PackageCheck, BadgeCheck, Wrench, MapPin];

export function TrustSection() {
  return (
    <section className="border-b border-zinc-100 bg-white py-16">
      <Container>
        <div className="grid divide-y divide-zinc-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {site.trustStats.map((stat, index) => {
            const Icon = icons[index];
            return (
              <div key={stat.label} className="px-8 py-8 first:pl-0 last:pr-0">
                <div className="mb-4 grid size-10 place-items-center rounded-sm bg-red-50 text-red-600">
                  <Icon size={20} />
                </div>
                <p className="text-2xl font-black text-zinc-950">{stat.value}</p>
                <p className="mt-1.5 text-sm leading-6 text-zinc-500">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
