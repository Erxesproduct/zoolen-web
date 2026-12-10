"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogOut, Package, Save, User } from "lucide-react";
import { DELIVERY_ZONES } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { CustomerProfile } from "@/lib/types";

function AccountForm({
  initialProfile,
  onSave,
}: {
  initialProfile: CustomerProfile;
  onSave: (profile: CustomerProfile) => void;
}) {
  const [profile, setProfile] = useState<CustomerProfile>(initialProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(profile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-[#162032]">Овог нэр *</span>
          <input
            type="text"
            required
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            placeholder="Жишээ: Б.Анужин"
            className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-[#162032]">Утасны дугаар *</span>
          <input
            type="tel"
            required
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            placeholder="88001122"
            className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-[#162032]">Имэйл хаяг</span>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            placeholder="name@example.com"
            className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-[#162032]">Дүүрэг / Аймаг</span>
          <select
            value={profile.district}
            onChange={(e) => setProfile({ ...profile, district: e.target.value })}
            className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
          >
            {DELIVERY_ZONES.flatMap((z) => z.districts).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold text-[#162032]">Хүргэлтийн дэлгэрэнгүй хаяг</span>
        <textarea
          rows={3}
          value={profile.addressLine}
          onChange={(e) => setProfile({ ...profile, addressLine: e.target.value })}
          placeholder="Хороо, байр, орц, орцны код, тоот..."
          className="mt-1 w-full rounded-xl border border-[#C58852]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-base sm:text-sm"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C58852]"
      >
        <Save className="h-4 w-4" /> Мэдээлэл хадгалах
      </button>
    </form>
  );
}

export default function AccountPage() {
  const { account, orders, wishlist, saveAccount, signOutAccount, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#162032] p-6 text-white sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B488]">
            <User className="h-3.5 w-3.5" /> Хэрэглэгчийн булан
          </span>
          <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
            {account.profile.fullName ? `Сайн байна уу, ${account.profile.fullName}` : "Миний бүртгэл"}
          </h1>
        </div>
        {account.signedIn && (
          <button
            type="button"
            onClick={signOutAccount}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" /> Гарах
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#C58852]/25 bg-white p-6 lg:col-span-8">
          <h2 className="font-serif text-2xl font-semibold text-[#162032]">
            Хүргэлтийн хаяг & Холбоо барих
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Хадгалсан мэдээлэл таны дараагийн захиалга дээр автоматаар бөглөгдөнө.
          </p>
          <div className="mt-5">
            {hydrated ? (
              <AccountForm
                key={`${account.signedIn}-${account.profile.phone}-${account.profile.fullName}`}
                initialProfile={account.profile}
                onSave={(profile) => saveAccount({ signedIn: true, profile })}
              />
            ) : (
              <p className="text-sm text-[#6B7280]">Ачаалж байна...</p>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <Link
            href="/orders"
            className="zoolen-card block rounded-3xl bg-white p-5"
          >
            <Package className="h-5 w-5 text-[#C58852]" />
            <p className="mt-2 font-serif text-3xl font-semibold text-[#162032]">{orders.length}</p>
            <p className="text-xs font-semibold text-[#4B5563]">Нийт захиалга →</p>
          </Link>

          <Link
            href="/wishlist"
            className="zoolen-card block rounded-3xl bg-white p-5"
          >
            <p className="text-xs font-bold text-[#C58852]">✦</p>
            <p className="mt-1 font-serif text-3xl font-semibold text-[#162032]">
              {wishlist.length}
            </p>
            <p className="text-xs font-semibold text-[#4B5563]">Хүслийн жагсаалт →</p>
          </Link>
        </aside>
      </div>
    </div>
  );
}
