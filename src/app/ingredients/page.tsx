import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Leaf } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { BOTANICAL_INGREDIENTS } from "@/lib/ingredients";
import { IngredientAtlas } from "@/components/IngredientAtlas";
import { RitualBuilder } from "@/components/RitualBuilder";

export const metadata: Metadata = {
  title: "Монгол Жор & Орц Найрлага | Zoolen Niche Naturals",
  description:
    "Монгол бэлчээрийн ясны тос, чацаргана, чихэр өвс, унаган цэцэгсийн охь, халгай болон Эктойн, 4D Гиалуроны хүчлийн тайлбар.",
};

export default function IngredientsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#162032] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2B488]">
                <Leaf className="h-3.5 w-3.5" /> Mongolian Steppe Apothecary
              </span>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                Эх нутгийн байгалийн хүч ба шинжлэх ухааны жор
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F3ECE1]/85 sm:text-base">
                {catalog.shop.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#C58852]/35">
                <img
                  src="/images/editorial/zoolen-steppe-apothecary.jpg"
                  alt="Zoolen botanical ingredients"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Atlas */}
      <IngredientAtlas />

      {/* Full Ingredient Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-semibold text-[#162032]">
          Гол идэвхт орцуудын үйлчилгээ
        </h2>
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BOTANICAL_INGREDIENTS.map((ing) => (
            <div
              key={ing.key}
              style={{ borderTopColor: ing.accentHex }}
              className="rounded-3xl border border-[#C58852]/25 border-t-4 bg-white p-6"
            >
              <p className="font-serif text-xs italic text-[#9E6B3C]">{ing.latinEn}</p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#162032]">
                {ing.nameMn}
              </h3>
              <p className="mt-1 text-[11px] font-semibold text-[#6B7280]">{ing.originMn}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#374151]">{ing.benefitMn}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C58852]"
          >
            Бүх бүтээгдэхүүн үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <RitualBuilder />
    </div>
  );
}
