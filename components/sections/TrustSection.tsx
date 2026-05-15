import { BadgeCheck, MapPin, PackageCheck, Wrench } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";

const icons = [PackageCheck, BadgeCheck, Wrench, MapPin];

export function TrustSection() {
  return (
    <section className="bg-slate-950 pb-12 text-white">
      <Container>
        <div className="grid overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
          {site.trustStats.map((stat, index) => {
            const Icon = icons[index];
            return (
              <div key={stat.label} className="border-white/10 p-6 sm:border-r last:border-r-0">
                <Icon className="mb-5 text-amber-300" size={26} />
                <p className="text-3xl font-black">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
