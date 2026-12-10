"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flower2, Home, ShoppingBag, Sparkles, User } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, setCartDrawerOpen } = useStore();

  // Hide on PDP where sticky Add-to-Bag bar is shown
  if (pathname.startsWith("/products/")) return null;

  const items = [
    { href: "/", label: "Нүүр", icon: Home },
    { href: "/shop", label: "Дэлгүүр", icon: Sparkles },
    { href: "/ingredients", label: "Орц", icon: Flower2 },
    { href: "/account", label: "Бүртгэл", icon: User },
  ];

  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#C58852]/30 bg-[#FAF7F2]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold ${
                active ? "text-[#C58852]" : "text-[#162032]/70"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold text-[#162032]"
        >
          <div className="relative">
            <ShoppingBag className="h-4 w-4 text-[#C58852]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#162032] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Сагс</span>
        </button>
      </div>
    </nav>
  );
}
