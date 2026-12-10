import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Бүх бүтээгдэхүүн | Zoolen Niche Naturals",
  description:
    "Zoolen Niche Naturals-ийн 100% натурал Монгол арьс арчилгаа, Booming Blooms, чацарганатай тос, цэвэрлэгч ба шампуниуд.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B7280]">
          Бүтээгдэхүүнүүдийг ачаалж байна...
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}
