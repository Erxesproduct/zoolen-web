"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

function QuickViewContent({
  product,
  onClose,
}: {
  product: ProductRecord;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );
  const price = getEffectivePrice(product);

  return (
    <div className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl border border-[#C58852]/35 bg-[#FAF7F2] shadow-2xl sm:grid-cols-2">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#162032] shadow"
        aria-label="Хаах"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="aspect-square bg-[#F5EFE6]">
        {product.images[0] && (
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        )}
      </div>

      <div className="flex flex-col p-6">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
          {product.categoryName}
        </span>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#162032]">{product.name}</h3>
        <p className="mt-2 text-lg font-bold text-[#162032]">{formatMnt(price)}</p>

        {product.ingredients.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.ingredients.map((ing) => (
              <span
                key={ing}
                className="rounded-full bg-[#F2EBE0] px-2.5 py-0.5 text-[10px] font-semibold text-[#162032]"
              >
                ✦ {ing}
              </span>
            ))}
          </div>
        )}

        <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-[#4B5563]">
          {product.shortDescription || product.description}
        </p>

        {product.options.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-bold text-[#162032]">{product.options[0].name}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.options[0].values.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSelectedOption(v)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    selectedOption === v
                      ? "border-[#162032] bg-[#162032] text-white"
                      : "border-[#C58852]/35 bg-white text-[#162032]"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <button
            type="button"
            onClick={() => {
              addToCart(product.id, 1, selectedOption, true);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#162032] py-3 text-xs font-semibold text-white hover:bg-[#C58852]"
          >
            <ShoppingBag className="h-4 w-4" /> Сагсанд нэмэх
          </button>
          <Link
            href={`/products/${product.slug}`}
            onClick={onClose}
            className="text-center text-xs font-semibold text-[#9E6B3C] underline"
          >
            Дэлгэрэнгүй үзэх →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  if (!quickViewProduct) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#162032]/55 p-4 backdrop-blur-xs">
      <QuickViewContent
        key={quickViewProduct.id}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
