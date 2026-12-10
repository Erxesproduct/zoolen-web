"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, CreditCard, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { DELIVERY_ZONES, DISPATCH_SCHEDULE_MN, getDeliveryZone } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type {
  CustomerProfile,
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

function CheckoutForm({ initialCustomer }: { initialCustomer: CustomerProfile }) {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart, saveOrder, saveAccount, account, showToast } = useStore();

  const [customer, setCustomer] = useState<CustomerProfile>(initialCustomer);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_zone_a");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const zone = getDeliveryZone(deliveryZone);
  const totalMnt = cartSubtotal + zone.feeMnt;

  const handleZoneChange = (code: DeliveryZoneCode) => {
    setDeliveryZone(code);
    const nextZone = getDeliveryZone(code);
    setCustomer((prev) => ({
      ...prev,
      city: code.startsWith("ub_") ? "Улаанбаатар" : "Орон нутаг",
      district: nextZone.districts[0],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }
    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setError("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; order?: StoredOrder; error?: string };
      if (!res.ok || !data.ok || !data.order) {
        throw new Error(data.error || "Захиалга баталгаажуулахад алдаа гарлаа.");
      }

      saveOrder(data.order);
      saveAccount({ signedIn: account.signedIn || true, profile: customer });
      clearCart();
      showToast(`Захиалга ${data.order.orderNumber} амжилттай бүртгэгдлээ.`);
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-[#C58852]/25 bg-white p-10 text-center">
        <h2 className="font-serif text-2xl font-semibold text-[#162032]">
          Захиалах бүтээгдэхүүн алга байна
        </h2>
        <p className="mt-1.5 text-sm text-[#6B7280]">
          Эхлээд Zoolen Niche Naturals-ийн бүтээгдэхүүнээс сагсандаа нэмээрэй.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold text-white"
        >
          Дэлгүүр үзэх <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Checkout Sections */}
      <div className="space-y-6 lg:col-span-7">
        {/* 1. 5 Official Delivery Zones */}
        <section className="rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#162032]">
            <Truck className="h-5 w-5 text-[#C58852]" /> 1. Хүргэлтийн бүс сонгох (5 бүс)
          </h2>
          <p className="mt-1 text-xs text-[#9E6B3C]">✦ {DISPATCH_SCHEDULE_MN}</p>

          <div className="mt-4 space-y-2.5">
            {DELIVERY_ZONES.map((z) => {
              const active = deliveryZone === z.code;
              return (
                <button
                  key={z.code}
                  type="button"
                  onClick={() => handleZoneChange(z.code)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#162032] bg-[#FAF7F2] ring-1 ring-[#162032]"
                      : "border-[#C58852]/25 bg-white hover:border-[#C58852]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-lg font-semibold text-[#162032]">
                      {z.nameMn}
                    </span>
                    <span className="rounded-full bg-[#162032] px-3 py-0.5 text-xs font-bold text-[#E2B488]">
                      {formatMnt(z.feeMnt)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-[#9E6B3C]">
                    {z.estimatedTimeMn}
                  </p>
                  <p className="mt-1 text-xs text-[#4B5563]">{z.coverageMn}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Customer Address */}
        <section className="rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6">
          <h2 className="font-serif text-2xl font-semibold text-[#162032]">
            2. Хүлээн авагчийн мэдээлэл
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-[#162032]">Овог нэр *</span>
              <input
                type="text"
                required
                value={customer.fullName}
                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                placeholder="Жишээ: Б.Анужин"
                className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#162032]">Утасны дугаар *</span>
              <input
                type="tel"
                required
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                placeholder="88001122"
                className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
              />
            </label>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-[#162032]">Имэйл (заавал биш)</span>
              <input
                type="email"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                placeholder="name@example.com"
                className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#162032]">Дүүрэг / Аймаг *</span>
              <select
                value={customer.district}
                onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
              >
                {zone.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-xs font-semibold text-[#162032]">Дэлгэрэнгүй хаяг *</span>
            <textarea
              required
              rows={3}
              value={customer.addressLine}
              onChange={(e) => setCustomer({ ...customer, addressLine: e.target.value })}
              placeholder="Хороо, хотхон, байр, орц, орцны код, тоот..."
              className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
            />
          </label>

          <label className="mt-4 block">
            <span className="text-xs font-semibold text-[#162032]">Нэмэлт тэмдэглэл</span>
            <input
              type="text"
              value={customer.notes || ""}
              onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
              placeholder="Хүргэлтийн цаг эсвэл нэмэлт санамж..."
              className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
            />
          </label>
        </section>

        {/* 3. Payment Method */}
        <section className="rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#162032]">
            <CreditCard className="h-5 w-5 text-[#C58852]" /> 3. Төлбөрийн хэлбэр
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPaymentMethod("qpay")}
              className={`rounded-2xl border p-4 text-left transition ${
                paymentMethod === "qpay"
                  ? "border-[#162032] bg-[#FAF7F2] ring-1 ring-[#162032]"
                  : "border-[#C58852]/25 bg-white"
              }`}
            >
              <p className="font-serif text-lg font-semibold text-[#162032]">QPay QR & Банкны апп</p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Хаан, Голомт, ХХБ, SocialPay, М Банк шууд холбогдоно.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("bank_transfer")}
              className={`rounded-2xl border p-4 text-left transition ${
                paymentMethod === "bank_transfer"
                  ? "border-[#162032] bg-[#FAF7F2] ring-1 ring-[#162032]"
                  : "border-[#C58852]/25 bg-white"
              }`}
            >
              <p className="font-serif text-lg font-semibold text-[#162032]">Дансаар шилжүүлэх</p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Захиалгын дугаар гүйлгээний утга дээр бичиж төлнө.
              </p>
            </button>
          </div>
        </section>

        {/* 4. eBarimt */}
        <section className="rounded-3xl border border-[#C58852]/25 bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#162032]">
            <Receipt className="h-5 w-5 text-[#3B523E]" /> 4. НӨАТ-ын eBarimt
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setEbarimtType("individual")}
              className={`rounded-2xl border px-4 py-3 text-xs font-semibold ${
                ebarimtType === "individual"
                  ? "border-[#162032] bg-[#162032] text-white"
                  : "border-[#C58852]/30 bg-white text-[#162032]"
              }`}
            >
              Хувь хүн (B2C)
            </button>
            <button
              type="button"
              onClick={() => setEbarimtType("organization")}
              className={`rounded-2xl border px-4 py-3 text-xs font-semibold ${
                ebarimtType === "organization"
                  ? "border-[#162032] bg-[#162032] text-white"
                  : "border-[#C58852]/30 bg-white text-[#162032]"
              }`}
            >
              Байгууллага (B2B)
            </button>
          </div>

          {ebarimtType === "organization" && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-[#162032]">
                  Байгууллагын РД (7 орон) *
                </span>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={7}
                  value={companyRegister}
                  onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                  placeholder="5123456"
                  className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-[#162032]">Байгууллагын нэр</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Жишээ: Зөөлөн Натурал ХХК"
                  className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
                />
              </label>
            </div>
          )}
        </section>
      </div>

      {/* Right Order Summary */}
      <aside className="lg:col-span-5">
        <div className="sticky top-24 rounded-3xl border border-[#C58852]/35 bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold text-[#162032]">
            Таны захиалга ({items.length})
          </h2>

          <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
            {items.map(({ product, quantity, selectedOption }) => {
              const lineTotal = getEffectivePrice(product) * quantity;
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#C58852]/20 bg-[#FAF7F2] p-2.5"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-sm font-semibold text-[#162032]">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">
                      Тоо: {quantity} {selectedOption ? `· ${selectedOption}` : ""}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#162032]">
                    {formatMnt(lineTotal)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 space-y-2 border-t border-[#C58852]/25 pt-4 text-sm">
            <div className="flex justify-between text-[#4B5563]">
              <span>Барааны дүн</span>
              <span className="font-semibold text-[#162032]">{formatMnt(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between text-[#4B5563]">
              <span>{zone.nameMn}</span>
              <span className="font-semibold text-[#162032]">{formatMnt(zone.feeMnt)}</span>
            </div>
            <div className="flex justify-between border-t border-[#C58852]/25 pt-3 font-serif text-2xl font-semibold text-[#162032]">
              <span>Нийт төлөх</span>
              <span>{formatMnt(totalMnt)}</span>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#162032] py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C58852] disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            {submitting
              ? "Захиалга үүсгэж байна..."
              : `Захиалга баталгаажуулах · ${formatMnt(totalMnt)}`}
          </button>

          <p className="mt-3 text-center text-[11px] leading-relaxed text-[#6B7280]">
            {catalog.shop.termsOfService}
          </p>
        </div>
      </aside>
    </form>
  );
}

export default function CheckoutPage() {
  const { account, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6B3C]">
          Zoolen Niche Naturals · Шуурхай захиалга
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
          Захиалга баталгаажуулах
        </h1>
      </div>

      {hydrated ? (
        <CheckoutForm
          key={`${account.profile.phone}-${account.profile.fullName}`}
          initialCustomer={account.profile}
        />
      ) : (
        <div className="py-16 text-center text-sm text-[#6B7280]">
          Захиалгын хуудсыг ачаалж байна...
        </div>
      )}
    </div>
  );
}
