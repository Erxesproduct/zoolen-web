"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Flower2, ShoppingBag, Sparkles, Sun } from "lucide-react";
import { catalog, formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

type HeroWorld = "booming" | "seabuckthorn";

const WORLDS: Record<
  HeroWorld,
  {
    key: HeroWorld;
    tabLabel: string;
    eyebrow: string;
    headline: string;
    subline: string;
    productId: number;
    secondaryProductId: number;
    surfaceBg: string;
    panelBg: string;
    accentColor: string;
    pills: string[];
    ctaHref: string;
  }
> = {
  booming: {
    key: "booming",
    tabLabel: "Цэцэгстэй Booming Blooms",
    eyebrow: "Zoolen Special Edition · Монгол Унаган Цэцэгсийн Охь",
    headline: "Монгол талын цэцэгс, тансаг давхар фазын ийлдэс",
    subline:
      "Бэлчээрийн малын нарийн ширхэгт ясны тос, унаган цэцэгсийн охь болон орчин үеийн дермо-инновацийг хослуулсан Booming Blooms цуврал.",
    productId: 500619,
    secondaryProductId: 500616,
    surfaceBg: "#162032",
    panelBg: "#1E2B42",
    accentColor: "#E2B488",
    pills: ["Унаган цэцэгсийн охь", "Давхар фазын чийгшил", "Шөнийн нөхөн төлжүүлэлт"],
    ctaHref: "/shop?collection=booming-blooms",
  },
  seabuckthorn: {
    key: "seabuckthorn",
    tabLabel: "Монгол Чацаргана & Өвлийн Арчилгаа",
    eyebrow: "Steppe Sea Buckthorn · Хуурай Эрс Тэрс Уур Амьсгалд",
    headline: "Монгол чацаргана ба гиалуроны хүчлийн гүн хамгаалалт",
    subline:
      "Монгол орны хуурай, ширүүн өвлийн уур амьсгалд зориулсан чацарганатай өдөр, шөнийн тэжээлийн тос ба иж бүрэн өвлийн арчилгаа.",
    productId: 417208,
    secondaryProductId: 500601,
    surfaceBg: "#28221B",
    panelBg: "#362C22",
    accentColor: "#E6A563",
    pills: ["Монгол чацаргана", "Гиалуроны хүчил", "Ясны тосны тэжээл"],
    ctaHref: "/shop?collection=seabuckthorn",
  },
};

export function ZoolenHero() {
  const [worldKey, setWorldKey] = useState<HeroWorld>("booming");
  const { addToCart } = useStore();
  const world = WORLDS[worldKey];
  const heroProduct = getProductById(world.productId) ?? catalog.products[0];
  const secondaryProduct = getProductById(world.secondaryProductId);

  return (
    <section
      style={{ backgroundColor: world.surfaceBg }}
      className="relative overflow-hidden text-[#FAF7F2] transition-colors duration-700"
    >
      {/* Subtle Mongolian Toono Geometric Halo Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-[460px] w-[460px] rounded-full border border-[#C58852]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-[330px] w-[330px] rounded-full border border-[#C58852]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#C58852]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Dual-World Switcher Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setWorldKey("booming")}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              worldKey === "booming"
                ? "border-[#E2B488] bg-[#C58852] text-[#162032]"
                : "border-white/20 bg-white/5 text-[#F3ECE1]/80 hover:border-[#E2B488]/60"
            }`}
          >
            <Flower2 className="h-3.5 w-3.5" />
            Цэцэгстэй Booming Blooms
          </button>
          <button
            type="button"
            onClick={() => setWorldKey("seabuckthorn")}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              worldKey === "seabuckthorn"
                ? "border-[#E2B488] bg-[#D47B2A] text-white"
                : "border-white/20 bg-white/5 text-[#F3ECE1]/80 hover:border-[#E2B488]/60"
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
            Монгол Чацаргана
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={world.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="inline-flex items-center gap-2.5">
                  <img
                    src={catalog.shop.logo}
                    alt="Zoolen emblem"
                    className="h-9 w-9 rounded-full border border-[#C58852]/60 bg-white/10 p-0.5"
                  />
                  <span
                    style={{ color: world.accentColor }}
                    className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                  >
                    {world.eyebrow}
                  </span>
                </div>

                <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                  {world.headline}
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F3ECE1]/85 sm:text-base">
                  {world.subline}
                </p>

                {/* Ingredient Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {world.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#C58852]/35 bg-white/5 px-3.5 py-1 text-[11px] font-medium text-[#E2B488]"
                    >
                      ✦ {pill}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={world.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C58852] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#162032] transition hover:bg-[#E2B488]"
                  >
                    Цуврал үзэх <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/ingredients"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2B488]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] transition hover:bg-white/10"
                  >
                    <Sparkles className="h-4 w-4 text-[#E2B488]" /> Монгол жор судлах
                  </Link>
                </div>

                {/* Heritage Metrics Strip */}
                <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#E2B488] sm:text-3xl">
                      100%
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#F3ECE1]/70">Натурал & Органик</p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#E2B488] sm:text-3xl">
                      {catalog.products.length}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#F3ECE1]/70">Мэргэжлийн жор</p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#E2B488] sm:text-3xl">
                      5 бүс
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#F3ECE1]/70">УБ & Орон нутаг</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Product Showcase Stage */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroProduct.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                style={{ backgroundColor: world.panelBg }}
                className="relative rounded-[2rem] border border-[#C58852]/35 p-4 sm:p-6 shadow-2xl"
              >
                {/* Arch-Framed Real Packaging Photo */}
                <Link
                  href={`/products/${heroProduct.slug}`}
                  className="block overflow-hidden rounded-[1.5rem] bg-[#FAF7F2]"
                >
                  <img
                    src={heroProduct.images[0]}
                    alt={heroProduct.name}
                    className="aspect-square w-full object-cover transition duration-700 hover:scale-104"
                  />
                </Link>

                {/* Spotlight Footer */}
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2B488]">
                      Онцлох бүтээгдэхүүн
                    </span>
                    <Link
                      href={`/products/${heroProduct.slug}`}
                      className="mt-0.5 block truncate font-serif text-xl font-semibold text-white hover:text-[#E2B488]"
                    >
                      {heroProduct.name}
                    </Link>
                    <p className="text-sm font-bold text-[#E2B488]">
                      {formatMnt(getEffectivePrice(heroProduct))}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(heroProduct.id, 1, undefined, true)}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FAF7F2] px-5 py-2.5 text-xs font-bold text-[#162032] transition hover:bg-[#E2B488]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Сагсанд нэмэх
                  </button>
                </div>

                {/* Companion Product Pill */}
                {secondaryProduct && (
                  <Link
                    href={`/products/${secondaryProduct.slug}`}
                    className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2.5 transition hover:border-[#C58852]/50"
                  >
                    <img
                      src={secondaryProduct.images[0]}
                      alt={secondaryProduct.name}
                      className="h-11 w-11 shrink-0 rounded-xl object-cover bg-white"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-white">
                        {secondaryProduct.name}
                      </p>
                      <p className="text-[11px] font-bold text-[#E2B488]">
                        {formatMnt(getEffectivePrice(secondaryProduct))}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#E2B488]" />
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
