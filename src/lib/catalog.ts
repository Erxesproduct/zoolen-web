import rawCatalog from "@/data/catalog.json";
import type { CatalogData, CategoryRecord, CollectionKey, ProductRecord } from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export interface CollectionMeta {
  key: CollectionKey;
  titleMn: string;
  subtitleEn: string;
  descriptionMn: string;
  accentHex: string;
  softBgHex: string;
  badgeTextHex: string;
}

export const COLLECTION_META: Record<CollectionKey, CollectionMeta> = {
  "booming-blooms": {
    key: "booming-blooms",
    titleMn: "Цэцэгстэй Booming Blooms",
    subtitleEn: "Zoolen Special Edition",
    descriptionMn:
      "Монгол унаган цэцэгсийн охь, давхар фазын ийлдэс бүхий онцгой цуврал — гүн чийгшүүлэлт, шинэчлэлт ба шөнийн тайвшрал.",
    accentHex: "#162032",
    softBgHex: "#EEF1F6",
    badgeTextHex: "#FFFFFF",
  },
  seabuckthorn: {
    key: "seabuckthorn",
    titleMn: "Монгол Чацаргана",
    subtitleEn: "Steppe Sea Buckthorn",
    descriptionMn:
      "Эрс тэрс, хуурай өвлийн уур амьсгалд арьсны хамгаалалтын давхаргыг нөхөн сэргээх Монгол чацаргана ба гиалуроны хүчлийн цуврал.",
    accentHex: "#D47B2A",
    softBgHex: "#FDF4EA",
    badgeTextHex: "#FFFFFF",
  },
  "gentle-cleansing": {
    key: "gentle-cleansing",
    titleMn: "Зөөлөн Цэвэрлэгээ",
    subtitleEn: "Gentle Botanical Cleansers",
    descriptionMn:
      "Арьсны байгалийн чийгшилтийг алдагдуулахгүйгээр бохирдол, будалтыг зөөлөн арилгах сүүн, усан, тосон болон хөөсөн цэвэрлэгчид.",
    accentHex: "#3C523D",
    softBgHex: "#EFF4EE",
    badgeTextHex: "#FFFFFF",
  },
  "herbal-hair": {
    key: "herbal-hair",
    titleMn: "Ургамлын Үс Арчилгаа",
    subtitleEn: "Herbal Scalp & Hair",
    descriptionMn:
      "Халгай, буудайн соёолж, чихэр өвс, овъёосны байгалийн хандаар хуйх ба үсний эрүүл тэнцвэрийг сэргээх шампуниуд.",
    accentHex: "#5B6B46",
    softBgHex: "#F3F5EC",
    badgeTextHex: "#FFFFFF",
  },
  "niche-treatments": {
    key: "niche-treatments",
    titleMn: "Тусгай Арчилгаа & Серум",
    subtitleEn: "Targeted Botanical Care",
    descriptionMn:
      "Чихэр өвсний Glabridin, Ниацинамид, Эктойн бүхий нөсөө толбоны эсрэг серум, үрэвслийн эсрэг тос ба иллэгийн төхөөрөмж.",
    accentHex: "#B57845",
    softBgHex: "#FAF2E9",
    badgeTextHex: "#FFFFFF",
  },
};

export const COLLECTION_LIST: CollectionMeta[] = [
  COLLECTION_META["booming-blooms"],
  COLLECTION_META.seabuckthorn,
  COLLECTION_META["gentle-cleansing"],
  COLLECTION_META["herbal-hair"],
  COLLECTION_META["niche-treatments"],
];

export function getCollectionMeta(key: CollectionKey): CollectionMeta {
  return COLLECTION_META[key] || COLLECTION_META["niche-treatments"];
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getEffectivePrice(product: ProductRecord): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function getAllProducts(): ProductRecord[] {
  return catalog.products;
}

export function getProductById(id: number): ProductRecord | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlugOrId(param: string): ProductRecord | undefined {
  const numeric = Number(param);
  if (Number.isInteger(numeric) && numeric > 0) return getProductById(numeric);
  const bySlug = catalog.products.find((p) => p.slug === param);
  if (bySlug) return bySlug;
  const trailing = Number(param.split("-").pop());
  if (Number.isInteger(trailing) && trailing > 0) return getProductById(trailing);
  return undefined;
}

export function getCategories(): CategoryRecord[] {
  return catalog.categories;
}

export function getProductsInCategory(categoryId: number): ProductRecord[] {
  return catalog.products.filter(
    (p) => p.categoryId === categoryId || p.categoryIds.includes(categoryId)
  );
}

export function getProductsByCollection(key: CollectionKey): ProductRecord[] {
  return catalog.products.filter((p) => p.collectionKey === key);
}

export function getBestsellers(limit = 8): ProductRecord[] {
  const byId = new Map(catalog.products.map((p) => [p.id, p]));
  const ordered = catalog.bestsellerIds
    .map((id) => byId.get(id))
    .filter((p): p is ProductRecord => Boolean(p));
  return ordered.slice(0, limit);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  return catalog.products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aScore =
        (a.collectionKey === product.collectionKey ? 3 : 0) +
        (a.categoryId === product.categoryId ? 1 : 0);
      const bScore =
        (b.collectionKey === product.collectionKey ? 3 : 0) +
        (b.categoryId === product.categoryId ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
