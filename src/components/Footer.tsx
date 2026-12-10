import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#C58852]/35 bg-[#162032] text-[#F3ECE1] pb-20 lg:pb-0">
      {/* Subtle Rose-Copper Top Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#162032] via-[#C58852] to-[#162032]" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Crest & Heritage */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={catalog.shop.logo}
                alt="Zoolen Niche Naturals"
                className="h-14 w-14 rounded-full bg-white/5 p-0.5"
              />
              <div>
                <p className="font-serif text-2xl font-semibold tracking-wider text-white">
                  ZOOLEN
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E2B488]">
                  Niche Naturals · Mongolia
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#F3ECE1]/80 sm:text-sm">
              Монгол бэлчээрийн малын нарийн ширхэгт ясны тос, эх нутгийн эмийн ургамал, цэцэгсийн охийг орчин үеийн гоо сайхны инновацитай хослуулсан 100% натурал, органик арьс арчилгаа.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={catalog.shop.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#C58852]/45 px-4 py-1.5 text-xs font-semibold text-[#E2B488] transition hover:bg-[#C58852] hover:text-[#162032]"
              >
                Facebook · Zoolen.Brand
              </a>
              <a
                href={catalog.shop.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#C58852]/45 px-4 py-1.5 text-xs font-semibold text-[#E2B488] transition hover:bg-[#C58852] hover:text-[#162032]"
              >
                Instagram · @zoolen_natural_beauty
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E2B488]">
              Цуглуулга & Цэс
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-[#F3ECE1]/85 sm:text-sm">
              <li>
                <Link href="/shop" className="hover:text-[#E2B488]">
                  Бүх бүтээгдэхүүн ({catalog.products.length})
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=booming-blooms" className="hover:text-[#E2B488]">
                  Цэцэгстэй Booming Blooms
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=seabuckthorn" className="hover:text-[#E2B488]">
                  Монгол Чацаргана цуврал
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="hover:text-[#E2B488]">
                  Орц найрлага & Монгол жор
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-[#E2B488]">
                  Хүргэлтийн 5 бүс & Төлбөр
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#E2B488]">
                  Захиалга шалгах
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E2B488]">
              Холбоо барих
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#F3ECE1]/85 sm:text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C58852]" />
                <a href={`tel:${catalog.shop.phone}`} className="hover:text-white">
                  {catalog.shop.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C58852]" />
                <a href={`mailto:${catalog.shop.email}`} className="hover:text-white">
                  {catalog.shop.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58852]" />
                <span>{catalog.shop.address}</span>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-[#C58852]/25 bg-white/5 px-3.5 py-2.5 text-[11px] text-[#E2B488]">
              {catalog.shop.dispatchDaysMn} · QPay & eBarimt
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#F3ECE1]/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Zoolen Niche Naturals (zoolen.mn). Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Монголдоо үйлдвэрлэсэн 100% органик ниш гоо сайхан</p>
        </div>
      </div>
    </footer>
  );
}
