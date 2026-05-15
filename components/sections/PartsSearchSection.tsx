"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { partCategories, parts } from "@/data/parts";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const inputClass =
  "min-h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-100";

export function PartsSearchSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [model, setModel] = useState("");

  const models = useMemo(
    () => Array.from(new Set(parts.flatMap((part) => part.compatibleModels))).sort(),
    []
  );

  const filteredParts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return parts.filter((part) => {
      const matchesQuery =
        !normalizedQuery ||
        part.name.toLowerCase().includes(normalizedQuery) ||
        part.category.toLowerCase().includes(normalizedQuery);
      const matchesCategory = !category || part.category === category;
      const matchesModel = !model || part.compatibleModels.includes(model);

      return matchesQuery && matchesCategory && matchesModel;
    });
  }, [category, model, query]);

  return (
    <section id="cari-part" className="bg-slate-950 py-20 text-white sm:py-24">
      <Container>
        <SectionHeader
          tone="dark"
          eyebrow="Cari sparepart"
          title="Filter part berdasarkan nama, kategori, atau model forklift"
          description="Pencarian ini berjalan client-side dari data dummy, siap dikembangkan ke katalog dinamis saat backend sudah tersedia."
        />
        <Card className="mt-10 border-white/10 bg-white p-5">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr]">
            <label className="text-sm font-bold text-slate-800">
              Nama part
              <div className="relative mt-2">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  className={`${inputClass} pl-11`}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Contoh: oil filter, hydraulic pump"
                  type="search"
                />
              </div>
            </label>
            <label className="text-sm font-bold text-slate-800">
              Kategori
              <select
                className={`${inputClass} mt-2`}
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">Semua kategori</option>
                {partCategories.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-bold text-slate-800">
              Model forklift
              <select
                className={`${inputClass} mt-2`}
                value={model}
                onChange={(event) => setModel(event.target.value)}
              >
                <option value="">Semua model</option>
                {models.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </Card>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {filteredParts.map((part) => (
            <div key={part.name} className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-amber-300">{part.category}</p>
                  <h3 className="mt-2 text-lg font-bold text-white">{part.name}</h3>
                </div>
                <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-slate-950">
                  {part.status}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Model: {part.compatibleModels.join(", ")}
              </p>
              <a
                href="#kontak"
                className="mt-5 inline-flex text-sm font-bold text-amber-300 transition hover:text-white"
              >
                Tanya Part Ini
              </a>
            </div>
          ))}
        </div>
        {filteredParts.length === 0 ? (
          <p className="mt-8 rounded-lg border border-white/10 bg-white/[0.06] p-5 text-sm text-slate-300">
            Part belum ditemukan di data dummy. Kirim model forklift atau part number lewat form untuk dicek manual.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
