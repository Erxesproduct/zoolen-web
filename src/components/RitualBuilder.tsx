"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Sparkles } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface RitualPreset {
  key: string;
  labelMn: string;
  subtitleMn: string;
  steps: Array<{ stepName: string; productId: number }>;
}

const RITUAL_PRESETS: RitualPreset[] = [
  {
    key: "winter",
    labelMn: "Хуурайшилт & Өвлийн хүйтэн",
    subtitleMn: "Чацарганатай чийгшил + шөнийн гүн тэжээлийн 3 шаттай хамгаалалт",
    steps: [
      { stepName: "1. Зөөлөн цэвэрлэгээ", productId: 150594 },
      { stepName: "2. Өдрийн чийгшил", productId: 500601 },
      { stepName: "3. Шөнийн тэжээл", productId: 500600 },
    ],
  },
  {
    key: "glow",
    labelMn: "Нөсөө толбо & Жигд өнгө",
    subtitleMn: "Чихэр өвсний Glabridin + Витамин С серум болон гүн чийгшүүлэгч тоник",
    steps: [
      { stepName: "1. Усан цэвэрлэгч", productId: 150583 },
      { stepName: "2. Чийгшүүлэгч тоник", productId: 150603 },
      { stepName: "3. Нөсөө толбоны серум", productId: 604581 },
    ],
  },
  {
    key: "blooms",
    labelMn: "Цэцэгстэй Booming Blooms",
    subtitleMn: "Zoolen Special Edition — 3 шаттай тансаг цэцэгсийн ийлдэс",
    steps: [
      { stepName: "1. Booster Essence", productId: 500617 },
      { stepName: "2. Concent Bi-Phase", productId: 500616 },
      { stepName: "3. Soothing Night", productId: 500614 },
    ],
  },
  {
    key: "hair",
    labelMn: "Ургамлын үс & бие арчилгаа",
    subtitleMn: "Байгалийн ургамлын шампунь ба чацарганатай биеийн тос",
    steps: [
      { stepName: "1. Хуурай үсний шампунь", productId: 497613 },
      { stepName: "2. Тослог үсний шампунь", productId: 497614 },
      { stepName: "3. Чацарганатай биеийн тос", productId: 358431 },
    ],
  },
];

export function RitualBuilder() {
  const [selectedKey, setSelectedKey] = useState(RITUAL_PRESETS[0].key);
  const { addMultipleToCart } = useStore();

  const preset = RITUAL_PRESETS.find((r) => r.key === selectedKey) ?? RITUAL_PRESETS[0];
  const resolvedSteps = preset.steps
    .map((s) => {
      const product = getProductById(s.productId);
      return product ? { ...s, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const bundleTotal = resolvedSteps.reduce((sum, s) => sum + getEffectivePrice(s.product), 0);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-[2rem] border border-[#C58852]/30 bg-white p-6 sm:p-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
              <Sparkles className="h-3.5 w-3.5" /> Хувийн Арчилгааны Жор
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
              Өөрийн арьсны хэрэгцээнд тохирох дарааллаа сонгоорой
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {RITUAL_PRESETS.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setSelectedKey(r.key)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  selectedKey === r.key
                    ? "border-[#162032] bg-[#162032] text-white"
                    : "border-[#C58852]/35 bg-[#FAF7F2] text-[#162032] hover:border-[#C58852]"
                }`}
              >
                {r.labelMn}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 text-sm text-[#4B5563]">{preset.subtitleMn}</p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {resolvedSteps.map(({ stepName, product }) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-[#C58852]/20 bg-[#FAF7F2] p-3.5 transition hover:border-[#C58852] sm:flex-col sm:items-stretch sm:p-4"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white sm:aspect-[4/3] sm:h-auto sm:w-full">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9E6B3C]">
                  {stepName}
                </span>
                <p className="mt-1 line-clamp-2 font-serif text-base font-semibold text-[#162032]">
                  {product.name}
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#162032]">
                  {formatMnt(getEffectivePrice(product))}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#C58852]/20 pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-[#6B7280]">
              3 шаттай иж бүрэн дарааллын нийт дүн (яг бодит үнэ):
            </p>
            <p className="font-serif text-2xl font-semibold text-[#162032]">
              {formatMnt(bundleTotal)}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              addMultipleToCart(
                resolvedSteps.map((s) => s.product.id),
                `${preset.labelMn} 3 шаттай арчилгаа сагсанд нэмэгдлээ.`
              )
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#C58852] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#162032] transition hover:bg-[#162032] hover:text-white"
          >
            <ShoppingBag className="h-4 w-4" /> 3 бүтээгдэхүүнийг сагсанд нэмэх
          </button>
        </div>
      </div>
    </section>
  );
}
