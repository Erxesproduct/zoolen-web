"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="rounded-3xl border border-[#C58852]/25 bg-white p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
          <Heart className="h-3.5 w-3.5 fill-current text-[#C58852]" /> Хүслийн жагсаалт
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
          Хадгалсан бүтээгдэхүүнүүд ({products.length})
        </h1>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-[#6B7280]">Ачаалж байна...</div>
      ) : products.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#C58852]/25 bg-white p-10 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#162032]">
            Хүслийн жагсаалт хоосон байна
          </h2>
          <p className="mt-1.5 text-sm text-[#6B7280]">
            Таалагдсан бүтээгдэхүүний зүрхэн дээр дарж энд хадгалаарай.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold text-white"
          >
            Дэлгүүр үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
