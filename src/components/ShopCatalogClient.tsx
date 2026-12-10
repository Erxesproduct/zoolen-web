"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import {
  COLLECTION_LIST,
  formatMnt,
  getAllProducts,
  getCategories,
  getEffectivePrice,
  getProductsInCategory,
} from "@/lib/catalog";
import type { CollectionKey } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

type SortMode = "featured" | "price_asc" | "price_desc";

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category")
    ? Number(searchParams.get("category"))
    : null;
  const initialCollection = (searchParams.get("collection") as CollectionKey | null) ?? null;

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    initialCategory && Number.isFinite(initialCategory) ? initialCategory : null
  );
  const [selectedCollection, setSelectedCollection] = useState<CollectionKey | null>(
    initialCollection
  );
  const [onlySets, setOnlySets] = useState(false);
  const [maxPrice, setMaxPrice] = useState(400000);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = useMemo(() => getCategories(), []);
  const allProducts = useMemo(() => getAllProducts(), []);

  const highestPrice = useMemo(
    () => Math.max(...allProducts.map((p) => getEffectivePrice(p)), 100000),
    [allProducts]
  );
  const effectiveMaxPrice = Math.min(maxPrice, highestPrice);

  const filteredProducts = useMemo(() => {
    const base = selectedCategory ? getProductsInCategory(selectedCategory) : allProducts;
    const q = query.trim().toLowerCase();

    const list = base.filter((p) => {
      const price = getEffectivePrice(p);
      if (price > effectiveMaxPrice) return false;
      if (selectedCollection && p.collectionKey !== selectedCollection) return false;
      if (onlySets && !p.isSet) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.ingredients.join(" ")} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else {
      sorted.sort(
        (a, b) =>
          b.verifiedOrderCount - a.verifiedOrderCount || Number(b.isFeatured) - Number(a.isFeatured)
      );
    }
    return sorted;
  }, [allProducts, selectedCategory, query, effectiveMaxPrice, selectedCollection, onlySets, sortBy]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedCollection ? 1 : 0) +
    (onlySets ? 1 : 0) +
    (effectiveMaxPrice < highestPrice ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory(null);
    setSelectedCollection(null);
    setOnlySets(false);
    setMaxPrice(highestPrice);
    setSortBy("featured");
    router.replace("/shop", { scroll: false });
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E6B3C]">
          Ангилал
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === null
                ? "border-[#162032] bg-[#162032] text-white"
                : "border-[#C58852]/30 bg-white text-[#162032] hover:border-[#C58852]"
            }`}
          >
            Бүгд ({allProducts.length})
          </button>
          {categories.map((cat) => {
            const count = getProductsInCategory(cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(active ? null : cat.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#C58852] bg-[#C58852] text-white"
                    : "border-[#C58852]/30 bg-white text-[#162032] hover:border-[#C58852]"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Collections */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E6B3C]">
          Цувралууд
        </h3>
        <div className="mt-3 space-y-2">
          {COLLECTION_LIST.map((col) => {
            const active = selectedCollection === col.key;
            return (
              <button
                key={col.key}
                type="button"
                onClick={() => setSelectedCollection(active ? null : col.key)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  active
                    ? "border-[#162032] bg-[#162032] text-white"
                    : "border-[#C58852]/25 bg-white text-[#162032] hover:border-[#C58852]"
                }`}
              >
                <span>{col.titleMn}</span>
                <span
                  style={{ backgroundColor: col.accentHex }}
                  className="h-2.5 w-2.5 rounded-full border border-white/50"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E6B3C]">
            Үнийн дээд хязгаар
          </h3>
          <span className="text-xs font-bold text-[#162032]">{formatMnt(effectiveMaxPrice)}</span>
        </div>
        <input
          type="range"
          min={20000}
          max={highestPrice}
          step={5000}
          value={effectiveMaxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[#C58852]"
          aria-label="Үнийн дээд хязгаар"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#6B7280]">
          <span>20,000₮</span>
          <span>{formatMnt(highestPrice)}</span>
        </div>
      </div>

      {/* Only Sets */}
      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#C58852]/25 bg-[#FAF7F2] px-3.5 py-2.5">
        <span className="text-xs font-semibold text-[#162032]">Зөвхөн иж бүрэн багцууд</span>
        <input
          type="checkbox"
          checked={onlySets}
          onChange={(e) => setOnlySets(e.target.checked)}
          className="h-4 w-4 accent-[#162032]"
        />
      </label>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#162032] py-2.5 text-xs font-semibold text-[#162032]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Шүүлтүүр цэвэрлэх ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Editorial Header */}
      <div className="rounded-[2rem] border border-[#C58852]/30 bg-[#162032] p-6 text-white sm:p-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2B488]">
          Zoolen Niche Naturals · {allProducts.length} Бодит Бүтээгдэхүүн
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-5xl">
          Бүх бүтээгдэхүүн & Цуврал
        </h1>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#F3ECE1]/80 sm:text-sm">
          Цэцэгстэй Booming Blooms, Монгол чацарганатай чийгшүүлэгч тос, зөөлөн цэвэрлэгчид болон ургамлын шампуниудаас сонголтоо хийгээрэй.
        </p>
      </div>

      {/* Search + Sort + Mobile Filter Button */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#9E6B3C]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Бүтээгдэхүүн, орц найрлага хайх..."
            className="w-full rounded-full border border-[#C58852]/35 bg-white py-2.5 pr-4 pl-10 text-base sm:text-sm text-[#162032] placeholder:text-[#6B7280] focus:border-[#162032] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#162032] bg-[#162032] px-4 py-2 text-xs font-semibold text-white lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#E2B488]" />
            Шүүлтүүр {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Эрэмбэлэх"
            className="rounded-full border border-[#C58852]/35 bg-white px-4 py-2 text-base sm:text-xs font-semibold text-[#162032] focus:outline-none"
          >
            <option value="featured">Эрэлттэй & Онцлох</option>
            <option value="price_asc">Үнэ: Багаас их рүү</option>
            <option value="price_desc">Үнэ: Ихээс бага руу</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-3xl border border-[#C58852]/25 bg-white p-5">
            {renderFilterControls()}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between text-xs text-[#6B7280]">
            <span>Нийт {filteredProducts.length} бүтээгдэхүүн</span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#9E6B3C] underline"
              >
                Бүгдийг харах
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-[#C58852]/25 bg-white p-10 text-center">
              <h2 className="font-serif text-2xl font-semibold text-[#162032]">
                Тохирох бүтээгдэхүүн олдсонгүй
              </h2>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Шүүлтүүрээ цэвэрлээд бүх бүтээгдэхүүнээ үзээрэй.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#162032] px-6 py-2.5 text-xs font-semibold text-white"
              >
                Бүх бүтээгдэхүүн харах
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#162032]/50 lg:hidden">
          <div className="flex h-[100dvh] w-[88vw] max-w-sm flex-col bg-[#FAF7F2]">
            <div className="flex items-center justify-between border-b border-[#C58852]/25 bg-[#162032] px-5 py-4 text-white">
              <h2 className="font-serif text-lg font-semibold">
                Шүүлтүүр ({filteredProducts.length})
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{renderFilterControls()}</div>
            <div className="border-t border-[#C58852]/25 bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-full bg-[#162032] py-3 text-xs font-semibold text-white"
              >
                {filteredProducts.length} бүтээгдэхүүн харах
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
