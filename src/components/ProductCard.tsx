"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { formatMnt, getCollectionMeta, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const col = getCollectionMeta(product.collectionKey);

  return (
    <article className="zoolen-card group flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Product Photo */}
      <div className="relative aspect-square overflow-hidden bg-[#F5EFE6]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-serif text-lg text-[#9E6B3C]">
              ZOOLEN
            </div>
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-col gap-1">
          {product.isSet && (
            <span className="rounded-full bg-[#162032]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#E2B488]">
              Иж бүрэн багц
            </span>
          )}
          {product.isPreorder && (
            <span className="rounded-full bg-[#C58852] px-2.5 py-0.5 text-[10px] font-semibold text-white">
              Урьдчилсан захиалга
            </span>
          )}
          {hasDiscount && product.discountPercent && (
            <span className="rounded-full bg-[#D47B2A] px-2.5 py-0.5 text-[10px] font-bold text-white">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хүслийн жагсаалт"
            className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-xs transition ${
              wishlisted
                ? "border-[#C58852] bg-[#C58852] text-white"
                : "border-white/60 bg-white/85 text-[#162032] hover:bg-white"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Түргэн харах"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/85 text-[#162032] backdrop-blur-xs transition hover:bg-white sm:flex"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Info Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center gap-1.5">
          <span
            style={{ backgroundColor: col.accentHex }}
            className="h-1.5 w-1.5 rounded-full"
          />
          <span className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E6B3C]">
            {product.categoryName}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 line-clamp-2 font-serif text-base font-semibold leading-snug text-[#162032] transition group-hover:text-[#9E6B3C] sm:text-lg"
        >
          {product.name}
        </Link>

        {/* Signature Ingredient Tag */}
        {product.ingredients[0] && (
          <p className="mt-1.5 truncate text-[11px] font-medium text-[#6B7280]">
            ✦ {product.ingredients.slice(0, 2).join(" · ")}
          </p>
        )}

        {/* Price + Add */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
          <div>
            <p className="text-sm font-bold text-[#162032] sm:text-base">{formatMnt(price)}</p>
            {hasDiscount && (
              <p className="text-[11px] text-[#9CA3AF] line-through">
                {formatMnt(product.price)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1, undefined, true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#162032] bg-[#162032] px-3 text-[11px] font-semibold text-white transition hover:border-[#C58852] hover:bg-[#C58852]"
            aria-label={`${product.name} сагсанд нэмэх`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Авах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
