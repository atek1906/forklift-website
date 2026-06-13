"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { partCategories, parts } from "@/data/parts";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const inputClass =
  "min-h-11 w-full rounded-sm border border-zinc-200 bg-white px-4 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950";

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

  const hasFilters = query || category || model;

  return (
    <section id="cari-part" className="bg-zinc-50 py-24">
      <Container>
        <SectionHeader
          eyebrow="Cari sparepart"
          title="Filter part berdasarkan nama, kategori, atau model"
          description="Pencarian berjalan langsung dari katalog. Kirim WhatsApp untuk konfirmasi stok dan harga."
        />

        <div className="mt-10 border border-zinc-200 bg-white p-5">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr_auto]">
            <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Nama part
              <div className="relative mt-2">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  size={16}
                />
                <input
                  className={`${inputClass} pl-9`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Contoh: oil filter, hydraulic pump"
                  type="search"
                />
              </div>
            </label>
            <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Kategori
              <select
                className={`${inputClass} mt-2`}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Semua kategori</option>
                {partCategories.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Model forklift
              <select
                className={`${inputClass} mt-2`}
                value={model}
                onChange={(e) => setModel(e.target.value)}
              >
                <option value="">Semua model</option>
                {models.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            {hasFilters ? (
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("");
                  setModel("");
                }}
                className="self-end flex items-center gap-1.5 rounded-sm border border-zinc-200 px-4 py-2.5 text-sm text-zinc-500 transition hover:border-zinc-950 hover:text-zinc-950"
              >
                <X size={14} /> Reset
              </button>
            ) : null}
          </div>
        </div>

        {filteredParts.length > 0 ? (
          <div className="mt-4 grid gap-px bg-zinc-200 md:grid-cols-2 lg:grid-cols-4">
            {filteredParts.map((part) => (
              <div key={part.name} className="bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-red-600">
                      {part.category}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold text-zinc-950">{part.name}</h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-sm px-2 py-0.5 text-xs font-bold ${
                      part.status === "Ready Stock"
                        ? "bg-green-50 text-green-700"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {part.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-zinc-500">
                  {part.compatibleModels.join(" · ")}
                </p>
                <a
                  href="#kontak"
                  className="mt-4 inline-block text-sm font-semibold text-red-600 transition hover:text-zinc-950"
                >
                  Tanya Part Ini →
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 border border-zinc-200 bg-white p-8 text-center">
            <p className="text-sm text-zinc-500">
              Part belum ditemukan. Kirim model atau part number lewat WhatsApp untuk dicek manual.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
