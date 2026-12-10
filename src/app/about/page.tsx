import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай | Zoolen Niche Naturals",
  description:
    "Zoolen Niche Naturals — Монгол бэлчээрийн ясны тос, эх нутгийн эмийн ургамлаар бүтээсэн 100% натурал гоо сайхны брэнд.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#162032] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3">
                <img
                  src={catalog.shop.logo}
                  alt="Zoolen Niche Naturals"
                  className="h-12 w-12 rounded-full border border-[#C58852]/60"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2B488]">
                  Зөөлөн · Natural · Mongolia · Handmade
                </span>
              </div>
              <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                Zoolen Niche Naturals — Эх нутгийн байгалийн тансаг өв
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#F3ECE1]/85 sm:text-base">
                {catalog.shop.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[#C58852]/35">
                <img
                  src="/images/editorial/zoolen-steppe-apothecary.jpg"
                  alt="Zoolen Mongolian botanical skincare"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Pillars + Official Contact */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#C58852]/25 bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">01 · Түүхий эд</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#162032]">
              Бэлчээрийн малын нарийн ширхэгт ясны тос
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Нарийн технологиор боловсруулсан эрдэслэг, тэжээллэг ясны тос нь Монгол хүний арьсны онцлогт дээд зэргээр шингэдэг.
            </p>
          </div>
          <div className="rounded-3xl border border-[#C58852]/25 bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">02 · Унаган ургамал</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#162032]">
              Чацаргана, Чихэр өвс & Талын цэцэгс
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Эх нутгийн эмийн чанарт ургамал, цэцэгсийн охийг Эктойн, Ниацинамид, 4 төрлийн гиалуроны хүчилтэй хослуулан бүтээв.
            </p>
          </div>
          <div className="rounded-3xl border border-[#C58852]/25 bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6B3C]">03 · Уур амьсгал</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#162032]">
              Эрс тэрс, хуурай уур амьсгалд зориулав
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Мэргэжлийн технологичийн тусгай жороор Монголын өвлийн хүйтэн, хаврын хуурай салхинд арьсыг бүрэн хамгаална.
            </p>
          </div>
        </div>

        {/* Contact Card */}
        <div className="mt-10 rounded-3xl border border-[#C58852]/25 bg-white p-6 sm:p-8">
          <h2 className="font-serif text-3xl font-semibold text-[#162032]">
            Албан ёсны холбоо барих
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:${catalog.shop.phone}`}
              className="rounded-2xl border border-[#C58852]/25 bg-[#FAF7F2] p-4 hover:border-[#C58852]"
            >
              <Phone className="h-4 w-4 text-[#C58852]" />
              <p className="mt-2 text-[11px] text-[#6B7280]">Утас</p>
              <p className="font-serif text-lg font-semibold text-[#162032]">
                {catalog.shop.phone}
              </p>
            </a>
            <a
              href={`mailto:${catalog.shop.email}`}
              className="rounded-2xl border border-[#C58852]/25 bg-[#FAF7F2] p-4 hover:border-[#C58852]"
            >
              <Mail className="h-4 w-4 text-[#C58852]" />
              <p className="mt-2 text-[11px] text-[#6B7280]">Имэйл</p>
              <p className="truncate font-serif text-lg font-semibold text-[#162032]">
                {catalog.shop.email}
              </p>
            </a>
            <a
              href={catalog.shop.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[#C58852]/25 bg-[#FAF7F2] p-4 hover:border-[#C58852]"
            >
              <p className="text-xs font-bold text-[#C58852]">FB</p>
              <p className="mt-1.5 text-[11px] text-[#6B7280]">Facebook</p>
              <p className="font-serif text-lg font-semibold text-[#162032]">/Zoolen.Brand</p>
            </a>
            <a
              href={catalog.shop.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[#C58852]/25 bg-[#FAF7F2] p-4 hover:border-[#C58852]"
            >
              <p className="text-xs font-bold text-[#C58852]">IG</p>
              <p className="mt-1.5 text-[11px] text-[#6B7280]">Instagram</p>
              <p className="truncate font-serif text-lg font-semibold text-[#162032]">
                @zoolen_natural_beauty
              </p>
            </a>
          </div>

          <div className="mt-5 flex items-start gap-2.5 text-xs text-[#4B5563]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58852]" />
            <span>{catalog.shop.address}</span>
          </div>

          <div className="mt-6">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C58852]"
            >
              Бүтээгдэхүүн үзэх <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
