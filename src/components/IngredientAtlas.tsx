"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { formatMnt, getAllProducts, getEffectivePrice } from "@/lib/catalog";
import { BOTANICAL_INGREDIENTS } from "@/lib/ingredients";
import { useStore } from "@/lib/store-context";

export function IngredientAtlas() {
  const [activeKey, setActiveKey] = useState(BOTANICAL_INGREDIENTS[0].key);
  const { addToCart } = useStore();

  const active =
    BOTANICAL_INGREDIENTS.find((i) => i.key === activeKey) ?? BOTANICAL_INGREDIENTS[0];

  const matchedProducts = useMemo(() => {
    const all = getAllProducts();
    return all
      .filter((p) => {
        const hay = `${p.name} ${p.description} ${p.ingredients.join(" ")}`.toLowerCase();
        return active.matchKeywords.some((kw) => hay.includes(kw));
      })
      .slice(0, 4);
  }, [active]);

  return (
    <section className="border-y border-[#C58852]/25 bg-[#F2EBE0]/65 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6B3C]">
              <Leaf className="h-3.5 w-3.5" /> Монгол Жор & Орц Найрлага
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
              Эх нутгийн өв ба шинжлэх ухааны уулзвар
            </h2>
          </div>
          <Link
            href="/ingredients"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#162032] underline underline-offset-4 hover:text-[#C58852]"
          >
            Бүх орцыг судлах <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Interactive Ingredient Selector Tabs */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {BOTANICAL_INGREDIENTS.map((ing) => {
            const isActive = ing.key === active.key;
            return (
              <button
                key={ing.key}
                type="button"
                onClick={() => setActiveKey(ing.key)}
                style={
                  isActive
                    ? { backgroundColor: ing.accentHex, borderColor: ing.accentHex, color: "#FFFFFF" }
                    : undefined
                }
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "shadow-md"
                    : "border-[#C58852]/35 bg-white text-[#162032] hover:border-[#C58852]"
                }`}
              >
                {ing.nameMn}
              </button>
            );
          })}
        </div>

        {/* Active Ingredient Feature Card */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            style={{ borderTopColor: active.accentHex }}
            className="flex flex-col justify-between rounded-3xl border border-[#C58852]/25 border-t-4 bg-white p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="font-serif text-sm italic text-[#9E6B3C]">{active.latinEn}</p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-[#162032]">
                {active.nameMn}
              </h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                {active.originMn}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#374151]">{active.benefitMn}</p>
            </div>

            <div className="mt-6 rounded-2xl bg-[#FAF7F2] p-4 text-xs leading-relaxed text-[#4B5563]">
              <strong className="text-[#162032]">Zoolen-ийн суурь онцлог:</strong> Монгол бэлчээрийн малын нарийн ширхэгт ясны тосыг эх нутгийн эмийн ургамалтай хослуулан мэргэжлийн технологичийн жороор бүтээв.
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-7">
            {matchedProducts.map((p) => (
              <div
                key={p.id}
                className="zoolen-card flex flex-col overflow-hidden rounded-2xl bg-white"
              >
                <Link
                  href={`/products/${p.slug}`}
                  className="aspect-[4/3] overflow-hidden bg-[#F5EFE6]"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-3.5">
                  <Link
                    href={`/products/${p.slug}`}
                    className="line-clamp-2 font-serif text-sm font-semibold text-[#162032] sm:text-base"
                  >
                    {p.name}
                  </Link>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <span className="text-xs font-bold text-[#9E6B3C] sm:text-sm">
                      {formatMnt(getEffectivePrice(p))}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(p.id, 1, undefined, true)}
                      className="rounded-full bg-[#162032] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#C58852]"
                    >
                      Сагсанд
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
