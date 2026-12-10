import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { StoreProvider } from "@/lib/store-context";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#162032",
};

export const metadata: Metadata = {
  title: {
    default: "Zoolen Niche Naturals | Монгол 100% Натурал Ниш Гоо Сайхан",
    template: "%s | Zoolen Niche Naturals",
  },
  description:
    "Монгол бэлчээрийн ясны тос, чацаргана, эх нутгийн эмийн ургамал, цэцэгсийн охийг орчин үеийн инновацитай хослуулсан 100% натурал органик арьс арчилгаа.",
  openGraph: {
    title: "Zoolen Niche Naturals — 100% Натурал Монгол Гоо Сайхан",
    description:
      "Цэцэгстэй BOOMING BLOOMS, Монгол чацарганатай өвлийн арчилгаа, ургамлын цэвэрлэгч ба шампунь.",
    type: "website",
    locale: "mn_MN",
    siteName: "Zoolen Niche Naturals",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-[#FAF7F2] text-[#1B1E23] antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
