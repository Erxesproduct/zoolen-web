"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const NAV_LINKS = [
  { href: "/shop", label: "Бүтээгдэхүүн" },
  { href: "/shop?collection=booming-blooms", label: "Booming Blooms" },
  { href: "/shop?collection=seabuckthorn", label: "Чацаргана" },
  { href: "/ingredients", label: "Орц & Жор" },
  { href: "/delivery", label: "Хүргэлт" },
  { href: "/about", label: "Бидний тухай" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();

  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const mobileMenuOpen = menuOpenPath === pathname;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
      {/* Top Heritage Announcement Strip */}
      <div className="bg-[#162032] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-[#F3ECE1]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>✦ 100% Натурал · Монголдоо Үйлдвэрлэв</span>
          <span className="hidden text-[#C58852] sm:inline">|</span>
          <span className="text-[#E2B488]">Хүргэлт: Даваа, Лхагва, Бямба гарагт</span>
          <span className="hidden text-[#C58852] md:inline">|</span>
          <a href={`tel:${catalog.shop.phone}`} className="hidden hover:text-white md:inline">
            Утас: {catalog.shop.phone}
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#C58852]/25 bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpenPath(mobileMenuOpen ? null : pathname)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58852]/35 bg-white text-[#162032] lg:hidden"
            aria-label="Цэс"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Brand Emblem + Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3">
            <img
              src={catalog.shop.logo}
              alt="Zoolen Niche Naturals"
              className="h-10 w-10 rounded-full object-contain sm:h-12 sm:w-12"
            />
            <div className="leading-tight">
              <span className="block font-serif text-xl font-semibold tracking-wider text-[#162032] sm:text-2xl">
                ZOOLEN
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9E6B3C] sm:text-[10px]">
                Niche Naturals
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] font-semibold tracking-wide transition ${
                    active
                      ? "text-[#C58852] underline underline-offset-8"
                      : "text-[#162032]/85 hover:text-[#C58852]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#162032] transition hover:bg-[#F2EBE0]"
              aria-label="Хайх"
            >
              <Search className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>

            <Link
              href="/wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-[#162032] transition hover:bg-[#F2EBE0] sm:flex"
              aria-label="Хүслийн жагсаалт"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C58852] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-[#162032] transition hover:bg-[#F2EBE0] sm:flex"
              aria-label="Хэрэглэгч"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="relative flex h-10 items-center gap-2 rounded-full border border-[#162032] bg-[#162032] px-3.5 text-xs font-semibold text-white transition hover:bg-[#23324D] sm:px-4"
              aria-label="Сагс нээх"
            >
              <ShoppingBag className="h-4 w-4 text-[#E2B488]" />
              <span className="hidden sm:inline">Сагс</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C58852] px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Inline Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#C58852]/20 bg-white px-4 py-3.5">
            <form onSubmit={handleSearch} className="mx-auto flex max-w-2xl items-center gap-2">
              <Search className="h-4 w-4 text-[#9E6B3C]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Чацаргана, Booming Blooms, нөсөө толбоны серум, шампунь хайх..."
                className="flex-1 bg-transparent text-base sm:text-sm text-[#162032] placeholder:text-[#6B7280] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#162032] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Хайх
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[#6B7280]"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex bg-[#162032]/50 backdrop-blur-xs lg:hidden">
          <div className="flex h-[100dvh] w-[84vw] max-w-xs flex-col bg-[#FAF7F2] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C58852]/25 bg-[#162032] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <img src={catalog.shop.logo} alt="Zoolen" className="h-9 w-9 rounded-full" />
                <div>
                  <p className="font-serif text-lg font-semibold tracking-wider">ZOOLEN</p>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#E2B488]">
                    Niche Naturals
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpenPath(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto p-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenPath(null)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#162032] hover:bg-[#F2EBE0]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-3 border-t border-[#C58852]/20" />
              <Link
                href="/orders"
                onClick={() => setMenuOpenPath(null)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:bg-[#F2EBE0]"
              >
                Миний захиалгууд
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMenuOpenPath(null)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:bg-[#F2EBE0]"
              >
                Хүслийн жагсаалт ({wishlist.length})
              </Link>
              <Link
                href="/account"
                onClick={() => setMenuOpenPath(null)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:bg-[#F2EBE0]"
              >
                Хэрэглэгчийн булан
              </Link>
            </nav>

            <div className="border-t border-[#C58852]/20 bg-[#F2EBE0] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-xs text-[#4B5563]">
              <p className="font-semibold text-[#162032]">Утас: {catalog.shop.phone}</p>
              <p className="mt-0.5">{catalog.shop.dispatchDaysMn}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpenPath(null)}
            className="flex-1"
            aria-label="Цэс хаах"
          />
        </div>
      )}
    </>
  );
}
