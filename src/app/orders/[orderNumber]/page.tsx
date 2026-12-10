"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Printer, QrCode, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { ORDER_STATUS_FLOW, getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { StoredOrder } from "@/lib/types";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { getOrderByNumber, hydrated } = useStore();
  const localOrder = getOrderByNumber(orderNumber);

  const [fetchedOrder, setFetchedOrder] = useState<StoredOrder | null>(null);
  const [fetchDone, setFetchDone] = useState(false);

  useEffect(() => {
    if (!hydrated || localOrder || !orderNumber) return;
    let active = true;
    fetch(`/api/orders?orderNumber=${encodeURIComponent(orderNumber)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; order?: StoredOrder } | null) => {
        if (active && data?.ok && data.order) {
          setFetchedOrder(data.order);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setFetchDone(true);
      });
    return () => {
      active = false;
    };
  }, [hydrated, localOrder, orderNumber]);

  const order = localOrder ?? fetchedOrder;

  if (!hydrated || (!order && !fetchDone)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#6B7280]">
        Захиалгын баримтыг ачаалж байна...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <div className="rounded-3xl border border-[#C58852]/25 bg-white p-10 text-center">
          <h1 className="font-serif text-2xl font-semibold text-[#162032]">
            {orderNumber} дугаартай захиалга олдсонгүй
          </h1>
          <Link
            href="/orders"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Захиалгууд руу буцах
          </Link>
        </div>
      </div>
    );
  }

  const currentMeta = getOrderStatusMeta(order.status);
  const timeline = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#162032] hover:text-[#C58852]"
        >
          <ArrowLeft className="h-4 w-4" /> Бүх захиалгууд
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full border border-[#C58852]/40 bg-white px-4 py-2 text-xs font-semibold text-[#162032]"
        >
          <Printer className="h-4 w-4" /> Баримт хэвлэх
        </button>
      </div>

      {/* Confirmation Banner */}
      <div className="rounded-3xl bg-[#162032] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C58852] px-3 py-1 text-[11px] font-bold text-[#162032]">
              <CheckCircle2 className="h-3.5 w-3.5" /> {currentMeta.labelMn}
            </span>
            <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Захиалга {order.orderNumber}
            </h1>
            <p className="mt-1 text-xs text-[#F3ECE1]/80">
              {new Date(order.createdAt).toLocaleString("mn-MN")} · {order.deliveryZoneTitle} (
              {order.estimatedDelivery})
            </p>
            <p className="mt-1 text-xs text-[#E2B488]">✦ {order.dispatchSchedule}</p>
          </div>
          <div className="rounded-2xl border border-[#C58852]/40 bg-white/5 px-5 py-3 text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E2B488]">
              Нийт дүн
            </p>
            <p className="font-serif text-2xl font-semibold">{formatMnt(order.totalMnt)}</p>
          </div>
        </div>
      </div>

      {/* 6-Step Timeline */}
      <section className="mt-6 rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">
          <Truck className="h-4 w-4" /> Захиалгын явц
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {timeline.map((step) => {
            const reached = currentMeta.stepIndex >= step.stepIndex;
            return (
              <div
                key={step.code}
                className={`rounded-2xl border p-3 ${
                  reached
                    ? "border-[#C58852] bg-[#FAF7F2]"
                    : "border-[#E5E7EB] bg-[#F9FAFB] opacity-60"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    reached ? "bg-[#162032] text-[#E2B488]" : "bg-white text-[#6B7280]"
                  }`}
                >
                  {step.stepIndex}
                </span>
                <p className="mt-2 text-xs font-semibold text-[#162032]">{step.labelMn}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* QPay / Payment */}
        <section className="rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#162032]">
            <QrCode className="h-5 w-5 text-[#C58852]" /> Төлбөрийн мэдээлэл
          </h2>
          {order.qpayInvoice ? (
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-[#C58852]/25 bg-[#FAF7F2] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#9E6B3C]">
                  QPay Invoice ·{" "}
                  {order.qpayInvoice.mode === "live" ? "Live" : "Architecture Preview"}
                </p>
                <p className="mt-1 font-mono text-xs text-[#162032]">
                  ID: {order.qpayInvoice.invoiceId}
                </p>
                {order.qpayInvoice.qrImageUrl ? (
                  <img
                    src={order.qpayInvoice.qrImageUrl}
                    alt="QPay QR"
                    className="mx-auto mt-3 h-40 w-40 rounded-xl border border-[#C58852]/30"
                  />
                ) : (
                  <div className="mt-3 rounded-xl border border-dashed border-[#C58852] bg-white p-3 text-xs text-[#4B5563]">
                    QR Payload:{" "}
                    <span className="break-all font-mono">{order.qpayInvoice.qrText}</span>
                    <p className="mt-1.5 text-[11px] text-[#6B7280]">
                      (erxes 3.0 дээр QPay эрх холбогдмогц шууд QR зураг гарна.)
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {order.qpayInvoice.deepLinks.slice(0, 6).map((dl) => (
                  <a
                    key={dl.name}
                    href={dl.link}
                    className="rounded-xl border border-[#C58852]/30 bg-[#FAF7F2] px-3 py-2 text-center text-xs font-semibold text-[#162032] hover:border-[#162032]"
                  >
                    {dl.description}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-[#C58852]/25 bg-[#FAF7F2] p-4 text-xs text-[#374151]">
              <p className="font-bold text-[#162032]">Дансны шилжүүлэг</p>
              <p className="mt-1 leading-relaxed">
                Гүйлгээний утга дээр <strong className="text-[#162032]">{order.orderNumber}</strong>{" "}
                дугаарыг бичиж төлнө үү. Лавлах утас: {catalog.shop.phone}.
              </p>
            </div>
          )}
        </section>

        {/* eBarimt & Recipient */}
        <section className="rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#162032]">
            <Receipt className="h-5 w-5 text-[#3B523E]" /> eBarimt баримт
          </h2>
          <div className="mt-4 space-y-2 rounded-2xl border border-[#C58852]/20 bg-[#FAF7F2] p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Төрөл</span>
              <span className="font-semibold text-[#162032]">
                {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
              </span>
            </div>
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Байгууллагын РД</span>
                <span className="font-semibold text-[#162032]">
                  {order.ebarimt.companyRegister}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#6B7280]">ДДТД</span>
              <span className="font-mono font-semibold text-[#162032]">{order.ebarimt.ddtd}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">НӨАТ (10%)</span>
              <span className="font-semibold text-[#162032]">
                {formatMnt(order.ebarimt.vatAmountMnt)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Нийт дүн</span>
              <span className="font-semibold text-[#162032]">
                {formatMnt(order.ebarimt.totalAmountMnt)}
              </span>
            </div>
            <div className="rounded-xl border border-dashed border-[#3B523E]/40 bg-white p-2.5 text-[11px] text-[#3B523E]">
              Төлөв:{" "}
              {order.ebarimt.status === "issued"
                ? "Баримт амжилттай бүртгэгдсэн"
                : "PosAPI тохиргоо хүлээгдэж байна (Architecture Preview)"}
            </div>
          </div>

          <div className="mt-4 space-y-1 rounded-2xl border border-[#C58852]/20 bg-[#FAF7F2] p-4 text-xs">
            <p className="font-bold uppercase tracking-wider text-[#9E6B3C]">Хүлээн авагч</p>
            <p className="font-semibold text-[#162032]">
              {order.customer.fullName} · {order.customer.phone}
            </p>
            <p className="text-[#4B5563]">
              {order.customer.city}, {order.customer.district}, {order.customer.addressLine}
            </p>
            {order.customer.notes && (
              <p className="text-[#6B7280]">Тэмдэглэл: {order.customer.notes}</p>
            )}
          </div>
        </section>
      </div>

      {/* Items */}
      <section className="mt-6 rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6">
        <h2 className="font-serif text-2xl font-semibold text-[#162032]">Захиалсан бараанууд</h2>
        <div className="mt-4 divide-y divide-[#C58852]/15">
          {order.items.map((item) => (
            <div
              key={`${item.productId}-${item.selectedOption || ""}`}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="font-serif text-base font-semibold text-[#162032]">{item.name}</p>
                <p className="text-xs text-[#6B7280]">
                  {formatMnt(item.unitPrice)} × {item.quantity}
                  {item.selectedOption ? ` (${item.selectedOption})` : ""}
                </p>
              </div>
              <span className="shrink-0 font-semibold text-[#162032]">
                {formatMnt(item.lineTotal)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-1.5 border-t border-[#C58852]/25 pt-4 text-sm">
          <div className="flex justify-between text-[#4B5563]">
            <span>Барааны дүн</span>
            <span>{formatMnt(order.subtotalMnt)}</span>
          </div>
          <div className="flex justify-between text-[#4B5563]">
            <span>{order.deliveryZoneTitle}</span>
            <span>{formatMnt(order.deliveryFeeMnt)}</span>
          </div>
          <div className="flex justify-between pt-2 font-serif text-2xl font-semibold text-[#162032]">
            <span>Нийт дүн</span>
            <span>{formatMnt(order.totalMnt)}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
