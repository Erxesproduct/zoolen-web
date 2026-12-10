"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { DELIVERY_ZONES, DISPATCH_SCHEDULE_MN } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart, hydrated } =
    useStore();

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const baseDeliveryFee = items.length > 0 ? DELIVERY_ZONES[0].feeMnt : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
            <ShoppingBag className="h-3.5 w-3.5" /> Миний сагс
          </span>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
            Худалдан авах сагс
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold text-[#9E6B3C] underline"
          >
            Сагс хоослох
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-[#6B7280]">Ачаалж байна...</div>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#C58852]/25 bg-white p-10 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#162032]">
            Таны сагс хоосон байна
          </h2>
          <p className="mt-1.5 text-sm text-[#6B7280]">
            Zoolen Niche Naturals-ийн 100% натурал арьс арчилгаанаас сонгоорой.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold text-white"
          >
            Дэлгүүр рүү буцах <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map(({ product, quantity, selectedOption }) => {
              const unitPrice = getEffectivePrice(product);
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="flex gap-4 rounded-2xl border border-[#C58852]/25 bg-white p-4"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F5EFE6]"
                  >
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#9E6B3C]">
                        {product.categoryName}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-0.5 block font-serif text-lg font-semibold text-[#162032] hover:text-[#9E6B3C]"
                      >
                        {product.name}
                      </Link>
                      {selectedOption && (
                        <p className="text-xs text-[#6B7280]">Сонголт: {selectedOption}</p>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-[#C58852]/35 bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity - 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Хасах"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity + 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Нэмэх"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#162032]">
                          {formatMnt(unitPrice * quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id, selectedOption)}
                          className="text-[#9CA3AF] hover:text-[#B91C1C]"
                          aria-label="Устгах"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#C58852]/30 bg-white p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#162032]">
                Захиалгын нийт дүн
              </h2>
              <p className="mt-1 text-[11px] text-[#9E6B3C]">✦ {DISPATCH_SCHEDULE_MN}</p>

              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#4B5563]">
                  <span>Барааны дүн</span>
                  <span className="font-semibold text-[#162032]">{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#4B5563]">
                  <span>УБ А бүсийн хүргэлт (эхлэх)</span>
                  <span className="font-semibold text-[#162032]">{formatMnt(baseDeliveryFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#C58852]/25 pt-3 font-serif text-xl font-semibold text-[#162032]">
                  <span>Тооцоолсон дүн</span>
                  <span>{formatMnt(cartSubtotal + baseDeliveryFee)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#162032] py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C58852]"
              >
                Захиалга баталгаажуулах <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop"
                className="mt-3 block text-center text-xs font-semibold text-[#9E6B3C] underline"
              >
                Нэмж бүтээгдэхүүн сонгох
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
