"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function OrdersPage() {
  const { orders, hydrated } = useStore();
  const [lookupCode, setLookupCode] = useState("");
  const router = useRouter();

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupCode.trim()) return;
    router.push(`/orders/${encodeURIComponent(lookupCode.trim().toUpperCase())}`);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="rounded-3xl bg-[#162032] p-6 text-white sm:p-8">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B488]">
          <Package className="h-3.5 w-3.5" /> Захиалгын хяналт
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Миний захиалгууд</h1>
        <form onSubmit={handleLookup} className="mt-5 flex max-w-md gap-2">
          <input
            type="text"
            value={lookupCode}
            onChange={(e) => setLookupCode(e.target.value)}
            placeholder="Захиалгын дугаар (жишээ: ZL-20261210-...)"
            className="flex-1 rounded-full bg-white px-4 py-2.5 text-base sm:text-sm font-medium text-[#162032] placeholder:text-[#6B7280]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C58852] px-5 py-2.5 text-xs font-bold text-[#162032]"
          >
            <Search className="h-4 w-4" /> Хайх
          </button>
        </form>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-[#6B7280]">Ачаалж байна...</div>
      ) : orders.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#C58852]/25 bg-white p-10 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#162032]">
            Одоогоор захиалга бүртгэгдээгүй байна
          </h2>
          <p className="mt-1.5 text-sm text-[#6B7280]">
            Захиалга хийсний дараа таны QPay нэхэмжлэх, eBarimt баримт болон хүргэлтийн явц энд харагдана.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold text-white"
          >
            Дэлгүүр үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => {
            const st = getOrderStatusMeta(order.status);
            return (
              <Link
                key={order.orderNumber}
                href={`/orders/${encodeURIComponent(order.orderNumber)}`}
                className="zoolen-card block rounded-3xl bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-serif text-xl font-semibold text-[#162032]">
                      {order.orderNumber}
                    </span>
                    <p className="text-xs text-[#6B7280]">
                      {new Date(order.createdAt).toLocaleString("mn-MN")} · {order.deliveryZoneTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#F2EBE0] px-3 py-1 text-[11px] font-semibold text-[#9E6B3C]">
                      {st.labelMn}
                    </span>
                    <span className="font-serif text-xl font-semibold text-[#162032]">
                      {formatMnt(order.totalMnt)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
