import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import {
  COLLECTION_LIST,
  catalog,
  getBestsellers,
  getCategories,
  getProductsByCollection,
  getProductsInCategory,
} from "@/lib/catalog";
import { DISPATCH_SCHEDULE_MN } from "@/lib/order-config";
import { ZoolenHero } from "@/components/ZoolenHero";
import { ProductCard } from "@/components/ProductCard";
import { IngredientAtlas } from "@/components/IngredientAtlas";
import { RitualBuilder } from "@/components/RitualBuilder";

export default function HomePage() {
  const categories = getCategories();
  const bestsellers = getBestsellers(8);
  const boomingProducts = getProductsByCollection("booming-blooms").slice(0, 4);

  return (
    <div>
      {/* 1. Authentic Dual-World Hero (Booming Blooms & Sea Buckthorn) */}
      <ZoolenHero />

      {/* 2. Authentic 5-Category Botanical Bar */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6B3C]">
              5 Үндсэн Ангилал
            </span>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
              Өөрийн арчилгааны төрлөө сонгоорой
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#162032] underline underline-offset-4 hover:text-[#C58852]"
          >
            Бүх {catalog.products.length} бүтээгдэхүүн <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-5">
          {categories.map((cat) => {
            const items = getProductsInCategory(cat.id);
            const cover = cat.image || items[0]?.images[0];
            return (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.id}`}
                className="zoolen-card group flex flex-col overflow-hidden rounded-2xl bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F5EFE6]">
                  {cover && (
                    <img
                      src={cover}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-106"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#162032] group-hover:text-[#9E6B3C]">
                      {cat.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6B7280]">{items.length} бүтээгдэхүүн</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#C58852]">
                    Үзэх <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Signature Mongolian Formula Story + Bespoke Editorial Photo */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-[#C58852]/30 bg-white">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative h-72 sm:h-96 lg:col-span-6 lg:h-full">
              <img
                src="/images/editorial/zoolen-steppe-apothecary.jpg"
                alt="Zoolen Niche Naturals Mongolian botanical apothecary"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div className="inline-flex items-center gap-2">
                <img
                  src={catalog.shop.logo}
                  alt="Zoolen Toono Logo"
                  className="h-9 w-9 rounded-full"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6B3C]">
                  Брэндийн Онцлог · Made in Mongolia
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-semibold leading-snug text-[#162032] sm:text-4xl">
                Монгол орны эрс тэрс уур амьсгалд зохицуулсан 100% натурал жор
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#374151]">
                {catalog.shop.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl bg-[#FAF7F2] p-3.5">
                  <p className="font-bold text-[#162032]">Нарийн ширхэгт ясны тос</p>
                  <p className="mt-1 text-[#6B7280]">Бэлчээрийн малын тэжээллэг эрдэслэг суурь</p>
                </div>
                <div className="rounded-2xl bg-[#FAF7F2] p-3.5">
                  <p className="font-bold text-[#162032]">Эмийн ургамал & Инноваци</p>
                  <p className="mt-1 text-[#6B7280]">Чацаргана, чихэр өвс, Эктойн ба 4D Гиалурон</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#162032] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C58852]"
                >
                  Бидний түүх <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/delivery"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C58852]/40 px-5 py-3 text-xs font-semibold text-[#162032] hover:bg-[#FAF7F2]"
                >
                  <Calendar className="h-4 w-4 text-[#C58852]" /> {DISPATCH_SCHEDULE_MN}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bestsellers Grid */}
      <section className="border-t border-[#C58852]/20 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6B3C]">
                <Sparkles className="h-3.5 w-3.5" /> Хэрэглэгчдийн Хайртай Сонголт
              </span>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#162032] sm:text-4xl">
                Хамгийн эрэлттэй бүтээгдэхүүнүүд
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#162032] px-5 py-2.5 text-xs font-semibold text-[#162032] hover:bg-[#162032] hover:text-white"
            >
              Дэлгүүр рүү орох <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Mongolian Steppe Ingredient Atlas */}
      <IngredientAtlas />

      {/* 6. Interactive 3-Step Mongolian Climate Skin Ritual Builder */}
      <RitualBuilder />

      {/* 7. Zoolen Special Edition — Booming Blooms Spotlight */}
      {boomingProducts.length > 0 && (
        <section className="bg-[#162032] py-14 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E2B488]">
                  Zoolen Special Edition
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                  Цэцэгстэй BOOMING BLOOMS цуврал
                </h2>
                <p className="mt-2 max-w-xl text-xs text-[#F3ECE1]/80 sm:text-sm">
                  {COLLECTION_LIST[0].descriptionMn}
                </p>
              </div>
              <Link
                href="/shop?collection=booming-blooms"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#C58852] px-5 py-2.5 text-xs font-bold text-[#162032] hover:bg-[#E2B488]"
              >
                Бүх Booming Blooms <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {boomingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
