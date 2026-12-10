"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Heart,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { catalog, formatMnt, getCollectionMeta, getEffectivePrice } from "@/lib/catalog";
import { DISPATCH_SCHEDULE_MN } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: ProductRecord;
  related: ProductRecord[];
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );

  const col = getCollectionMeta(product.collectionKey);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="pb-24 lg:pb-14">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#C58852]/20 bg-[#F2EBE0]/60 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#162032] hover:text-[#C58852]"
          >
            <ArrowLeft className="h-4 w-4" /> Бүх бүтээгдэхүүн рүү буцах
          </Link>
          <span className="text-[11px] font-semibold text-[#9E6B3C]">{col.titleMn}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-[#C58852]/25 bg-white shadow-sm">
              {product.images[activeImage] ? (
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-serif text-2xl text-[#9E6B3C]">
                  ZOOLEN
                </div>
              )}

              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {product.isSet && (
                  <span className="rounded-full bg-[#162032] px-3 py-1 text-[11px] font-semibold text-[#E2B488]">
                    Иж бүрэн багц
                  </span>
                )}
                {product.isPreorder && (
                  <span className="rounded-full bg-[#C58852] px-3 py-1 text-[11px] font-semibold text-white">
                    Урьдчилсан захиалга
                  </span>
                )}
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 ${
                      activeImage === idx ? "border-[#162032]" : "border-transparent opacity-70"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F2EBE0] px-3 py-1 text-[11px] font-semibold text-[#9E6B3C]">
                {product.categoryName}
              </span>
              <span className="text-xs text-[#6B7280]">100% Натурал · Монголдоо үйлдвэрлэв</span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#162032] sm:text-4xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
                {formatMnt(price)}
              </span>
              {hasDiscount && (
                <span className="text-lg text-[#9CA3AF] line-through">
                  {formatMnt(product.price)}
                </span>
              )}
            </div>

            {/* Preorder / Notice if present */}
            {product.isPreorder && product.shortDescription && (
              <div className="mt-4 rounded-2xl border border-[#C58852]/40 bg-[#FAF2E9] p-4 text-xs font-medium text-[#7C4A1D]">
                ✦ {product.shortDescription}
              </div>
            )}

            {/* Key Botanical Ingredients */}
            <div className="mt-5 rounded-2xl border border-[#C58852]/25 bg-white p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9E6B3C]">
                <Leaf className="h-3.5 w-3.5" /> Гол орц найрлага
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full border border-[#C58852]/30 bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#162032]"
                  >
                    ✦ {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Options */}
            {product.options.length > 0 && (
              <div className="mt-5 space-y-3">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <p className="text-xs font-bold text-[#162032]">{opt.name}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {opt.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setSelectedOption(val)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${
                            selectedOption === val
                              ? "border-[#162032] bg-[#162032] text-white"
                              : "border-[#C58852]/35 bg-white text-[#162032]"
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#C58852]/40 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-l-full hover:bg-[#FAF7F2]"
                  aria-label="Тоо хасах"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-r-full hover:bg-[#FAF7F2]"
                  aria-label="Тоо нэмэх"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, quantity, selectedOption, true)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#162032] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C58852]"
              >
                <ShoppingBag className="h-4 w-4" />
                Сагсанд нэмэх · {formatMnt(price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                  wishlisted
                    ? "border-[#C58852] bg-[#C58852] text-white"
                    : "border-[#C58852]/40 bg-white text-[#162032]"
                }`}
                aria-label="Хүслийн жагсаалт"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Dispatch & Delivery Info */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#C58852]/20 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#162032]">
                  <Calendar className="h-4 w-4 text-[#C58852]" /> Хүргэлтийн хуваарь
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  {DISPATCH_SCHEDULE_MN}. УБ А бүс 24ц (7,000₮).
                </p>
              </div>
              <div className="rounded-2xl border border-[#C58852]/20 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#162032]">
                  <ShieldCheck className="h-4 w-4 text-[#3B523E]" /> Төлбөр & Баталгаа
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  QPay, дансны шилжүүлэг & НӨАТ-ын eBarimt баримттай.
                </p>
              </div>
            </div>

            {/* Full Botanical Description */}
            <div className="mt-7 rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
                Дэлгэрэнгүй тайлбар & Хэрэглэх заавар
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#374151]">
                {product.description || product.shortDescription}
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-[#C58852]/15 pt-4 text-xs text-[#6B7280]">
                <Truck className="h-4 w-4 text-[#C58852]" />
                <span>Лавлах утас: {catalog.shop.phone} · {catalog.shop.termsOfService}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-14 sm:mt-20">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
                  Хослуулан хэрэглэхэд тохиромжтой
                </span>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162032]">
                  Төстэй бүтээгдэхүүнүүд
                </h2>
              </div>
              <Link href="/shop" className="text-xs font-semibold text-[#9E6B3C] underline">
                Бүгдийг үзэх →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Add-to-Bag Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C58852]/30 bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-[#6B7280]">{product.name}</p>
            <p className="font-serif text-lg font-semibold text-[#162032]">
              {formatMnt(price * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product.id, quantity, selectedOption, true)}
            className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-full bg-[#162032] px-5 py-2.5 text-xs font-semibold text-white"
          >
            <ShoppingBag className="h-4 w-4 text-[#E2B488]" /> Сагсанд нэмэх
          </button>
        </div>
      </div>
    </div>
  );
}
