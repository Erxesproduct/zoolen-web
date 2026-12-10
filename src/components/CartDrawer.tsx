"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { DISPATCH_SCHEDULE_MN } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!cartDrawerOpen) return null;

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#162032]/50 backdrop-blur-xs">
      <button
        type="button"
        className="flex-1"
        onClick={() => setCartDrawerOpen(false)}
        aria-label="Сагс хаах"
      />
      <div className="flex h-[100dvh] w-[90vw] max-w-md flex-col bg-[#FAF7F2] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C58852]/25 bg-[#162032] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#E2B488]" />
            <h2 className="font-serif text-lg font-semibold tracking-wide">
              Миний сагс ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20"
            aria-label="Хаах"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dispatch Info Strip */}
        <div className="border-b border-[#C58852]/20 bg-[#F2EBE0] px-5 py-2.5 text-[11px] font-medium text-[#162032]">
          ✦ {DISPATCH_SCHEDULE_MN} · Хүргэлт 7,000₮-с (5 бүс)
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-xl font-semibold text-[#162032]">
                Таны сагс хоосон байна
              </p>
              <p className="mt-1.5 text-xs text-[#6B7280]">
                100% натурал Монгол арьс арчилгааны бүтээгдэхүүнүүдээс сонгоорой.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#162032] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Дэлгүүр үзэх <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map(({ product, quantity, selectedOption }) => {
                const unitPrice = getEffectivePrice(product);
                return (
                  <div
                    key={`${product.id}-${selectedOption || ""}`}
                    className="flex gap-3.5 rounded-2xl border border-[#C58852]/20 bg-white p-3"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F5EFE6]"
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
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="line-clamp-2 font-serif text-sm font-semibold text-[#162032]"
                        >
                          {product.name}
                        </Link>
                        {selectedOption && (
                          <p className="text-[11px] text-[#6B7280]">{selectedOption}</p>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-[#C58852]/35 bg-[#FAF7F2]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, quantity - 1, selectedOption)}
                            className="flex h-7 w-7 items-center justify-center"
                            aria-label="Хасах"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-bold">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, quantity + 1, selectedOption)}
                            className="flex h-7 w-7 items-center justify-center"
                            aria-label="Нэмэх"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-bold text-[#162032]">
                            {formatMnt(unitPrice * quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, selectedOption)}
                            className="text-[#9CA3AF] hover:text-[#B91C1C]"
                            aria-label="Устгах"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#C58852]/25 bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#4B5563]">Барааны дүн</span>
              <span className="font-serif text-xl font-semibold text-[#162032]">
                {formatMnt(cartSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#6B7280]">
              Хүргэлтийн төлбөр (7,000₮–17,000₮) бүс сонгоход бодогдоно.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center rounded-full border border-[#162032] py-2.5 text-xs font-semibold text-[#162032]"
              >
                Сагс харах
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#162032] py-2.5 text-xs font-semibold text-white hover:bg-[#C58852]"
              >
                Захиалах <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
