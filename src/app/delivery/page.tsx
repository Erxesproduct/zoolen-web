import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, CreditCard, MapPin, Phone, Receipt, ShieldAlert, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { DELIVERY_ZONES, DISPATCH_SCHEDULE_MN, ORDER_STATUS_FLOW } from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Хүргэлтийн 5 бүс & Төлбөр | Zoolen Niche Naturals",
  description:
    "Улаанбаатар А/Б бүс, Орон нутаг 1/2/3 бүсийн хүргэлтийн тариф, Даваа/Лхагва/Бямба хуваарь, QPay ба eBarimt.",
};

export default function DeliveryPage() {
  const activeStatuses = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div>
      {/* Header */}
      <section className="bg-[#162032] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2B488]">
            <Calendar className="h-3.5 w-3.5" /> {DISPATCH_SCHEDULE_MN}
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Хүргэлтийн бүс, төлбөр & захиалгын төлөв
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F3ECE1]/85 sm:text-base">
            {catalog.shop.deliveryPolicy}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* 5 Exact Official Delivery Zones */}
        <section>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
            zoolen.mn Албан Ёсны Тариф
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162032]">
            1. Хүргэлтийн 5 бүс
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.code}
                className="zoolen-card flex flex-col justify-between rounded-3xl bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#C58852]" />
                      <h3 className="font-serif text-xl font-semibold text-[#162032]">
                        {zone.nameMn}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#162032] px-3 py-1 text-xs font-bold text-[#E2B488]">
                      {formatMnt(zone.feeMnt)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#9E6B3C]">
                    {zone.estimatedTimeMn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{zone.coverageMn}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#C58852]/15 pt-4">
                  {zone.districts.slice(0, 6).map((d) => (
                    <span
                      key={d}
                      className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-medium text-[#162032]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Order Status Lifecycle */}
        <section>
          <h2 className="font-serif text-3xl font-semibold text-[#162032]">
            2. Захиалгын 6 үе шат
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeStatuses.map((st) => (
              <div
                key={st.code}
                className="rounded-2xl border border-[#C58852]/25 bg-white p-5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#162032] text-xs font-bold text-[#E2B488]">
                  {st.stepIndex}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#162032]">
                  {st.labelMn}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{st.descriptionMn}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment, eBarimt & Return Policy */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#C58852]/25 bg-white p-6">
            <CreditCard className="h-5 w-5 text-[#C58852]" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-[#162032]">
              Төлбөрийн нөхцөл
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
              {catalog.shop.paymentPolicy} QPay болон дансны шилжүүлгээр төлөх боломжтой.
            </p>
          </div>

          <div className="rounded-3xl border border-[#C58852]/25 bg-white p-6">
            <Receipt className="h-5 w-5 text-[#3B523E]" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-[#162032]">
              НӨАТ-ын eBarimt
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
              Хувь хүн (B2C) болон 7 оронтой регистрийн дугаараар байгууллагын (B2B) eBarimt баримт олгох систем бэлэн.
            </p>
          </div>

          <div className="rounded-3xl border border-[#C58852]/25 bg-[#FAF2E9] p-6">
            <ShieldAlert className="h-5 w-5 text-[#D47B2A]" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-[#162032]">
              Буцаалтын журам
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
              {catalog.shop.termsOfService}
            </p>
          </div>
        </section>

        {/* Contact CTA */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#162032] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold">
              Хүргэлт ба захиалгын лавлах
            </h2>
            <p className="mt-1 text-xs text-[#F3ECE1]/80 sm:text-sm">
              Утас: {catalog.shop.phone} · Хаяг: {catalog.shop.address}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${catalog.shop.phone}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#C58852] px-5 py-2.5 text-xs font-bold text-[#162032]"
            >
              <Phone className="h-4 w-4" /> {catalog.shop.phone}
            </a>
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-white"
            >
              <Truck className="h-4 w-4 text-[#E2B488]" /> Захиалга шалгах
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
