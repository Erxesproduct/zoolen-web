import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 5637;
const DOMAIN = "zoolen.mn";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return `${base || "product"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImages(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => (typeof item === "string" ? item : item?.url))
    .filter((u) => typeof u === "string" && u.startsWith("http"));
}

function parseOptions(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function classifyCollection(name, categoryId) {
  const lower = String(name || "").toLowerCase();
  if (lower.includes("booming blooms") || lower.includes("цэцэгстэй")) return "booming-blooms";
  if (lower.includes("чацаргана") || lower.includes("seabuckthorn")) return "seabuckthorn";
  if (categoryId === 190295 || lower.includes("цэвэрлэгч") || lower.includes("cleans")) {
    return "gentle-cleansing";
  }
  if (categoryId === 189100 || lower.includes("шампунь") || lower.includes("үсний")) {
    return "herbal-hair";
  }
  return "niche-treatments";
}

function extractIngredients(name, description) {
  const hay = `${name} ${description}`.toLowerCase();
  const tags = [];
  if (hay.includes("чацаргана")) tags.push("Монгол чацаргана");
  if (hay.includes("цэцэг") || hay.includes("booming blooms")) tags.push("Унаган цэцэгсийн охь");
  if (hay.includes("чихэр өвс") || hay.includes("glabridin")) tags.push("Чихэр өвс (Glabridin)");
  if (hay.includes("гиалурон")) tags.push("Гиалуроны хүчил");
  if (hay.includes("ниацинамид") || hay.includes("витамин с")) tags.push("Ниацинамид & Витамин С");
  if (hay.includes("эктойн")) tags.push("Эктойн");
  if (hay.includes("халгай") || hay.includes("соёолж")) tags.push("Халгай & Буудайн соёолж");
  if (hay.includes("овъёос")) tags.push("Овъёос");
  if (hay.includes("ясны тос")) tags.push("Бэлчээрийн ясны тос");
  if (tags.length === 0) tags.push("100% Байгалийн охь");
  return tags.slice(0, 4);
}

function mapDeliveryCode(title, idx) {
  const t = String(title || "").toLowerCase();
  if (t.includes("а бүс")) return "ub_zone_a";
  if (t.includes("б бүс")) return "ub_zone_b";
  if (t.includes("1 бүс")) return "countryside_1";
  if (t.includes("2 бүс")) return "countryside_2";
  if (t.includes("3 бүс")) return "countryside_3";
  return `zone_${idx + 1}`;
}

async function run() {
  console.log(`[import] Fetching Zoolen Niche Naturals storefront (${DOMAIN})...`);
  const shopRes = await fetch(
    `https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`,
    { signal: AbortSignal.timeout(20000) }
  ).then((r) => r.json());

  const shop = shopRes?.data?.shop;
  const rawCategories = shopRes?.data?.categories || [];
  if (!shop) throw new Error("Failed to load zoolen.mn shop metadata from Zochil API");

  const categories = rawCategories
    .filter((c) => c.status === "enabled")
    .map((c) => ({
      id: Number(c.id),
      name: String(c.name).trim(),
      parentId: c.parent_id ? Number(c.parent_id) : null,
      image: c.image || null,
      isFeatured: Boolean(c.is_featured),
    }));

  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  // Paginated products fetch
  let page = 1;
  const rawProducts = [];
  while (page <= 10) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 20) break;
    page++;
  }

  console.log(`[import] Found ${rawProducts.length} products. Fetching full details...`);

  const products = [];
  for (const item of rawProducts) {
    const detailRes = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop-and-id/${SHOP_ID}/${item.id}`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const p = detailRes?.data || item;

    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(p.images);
    const description = cleanHtmlToText(p.description || "");
    const shortDescription = cleanHtmlToText(p.short_description || "") || description.split("\n")[0] || "";
    const categoryId = Number(p.category_id || categories[0]?.id || 0);
    const categoryIds = Array.isArray(p.category_ids) && p.category_ids.length > 0
      ? p.category_ids.map(Number)
      : [categoryId];
    const collectionKey = classifyCollection(p.name, categoryId);
    const ingredients = extractIngredients(p.name, description);
    const isSet =
      String(p.name || "").toLowerCase().includes("багц") ||
      String(p.name || "").toLowerCase().includes("set");

    products.push({
      id: Number(p.id),
      slug: slugify(p.name, p.id),
      name: String(p.name || "").trim(),
      sku: String(p.sku || `ZLN-${p.id}`),
      categoryId,
      categoryIds,
      categoryName: categoryMap.get(categoryId) || "Zoolen Niche Naturals",
      collectionKey,
      ingredients,
      price,
      salePrice,
      discountPercent,
      currency: "MNT",
      images,
      shortDescription,
      description,
      options: parseOptions(p.options),
      isFeatured: Boolean(p.featured),
      isSet,
      isPreorder: String(p.short_description || "").toLowerCase().includes("урьдчилсан захиалга"),
      verifiedOrderCount: Number(p.order_verified_count || 0),
      createdAt: p.created_at || new Date().toISOString(),
      updatedAt: p.updated_at || new Date().toISOString(),
    });
  }

  // Sort bestsellers by verifiedOrderCount desc + featured
  const bestsellers = [...products]
    .sort((a, b) => b.verifiedOrderCount - a.verifiedOrderCount || Number(b.isFeatured) - Number(a.isFeatured))
    .slice(0, 8)
    .map((p) => p.id);

  const deliveryOptions = (shop.delivery_options || [])
    .map((opt, idx) => ({
      id: Number(opt.id),
      code: mapDeliveryCode(opt.delivery_title, idx),
      title: String(opt.delivery_title || "").trim(),
      description: String(opt.delivery_description || "").trim(),
      feeMnt: Math.round(Number(opt.delivery_price || 0)),
    }))
    .sort((a, b) => a.feeMnt - b.feeMnt);

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: String(shop.name || "Zoolen Niche Naturals").trim(),
      mongolianName: "Зөөлөн Ниш Натуралс",
      taglineMn: "100% Натурал · Монгол Унаган Ургамал & Орчин Үеийн Инноваци",
      description: String(shop.description || "").trim(),
      logo: "/images/zoolen-logo.png",
      remoteLogo: shop.logo || null,
      phone: String(shop.phone || "80466566").trim(),
      email: String(shop.email || "myadagma@yahoo.com").trim(),
      address: String(shop.address || "").trim(),
      facebookUrl: "https://www.facebook.com/Zoolen.Brand",
      instagramUrl:
        "https://www.instagram.com/zoolen_natural_beauty/?fbclid=IwAR0PNQuEUuBbzNETMqwADcT3AomUsf5bPyb3WWQAAiBIG58hESErtVp2BNg",
      paymentPolicy: String(shop.payment_rule || "").trim(),
      deliveryPolicy: String(shop.delivery_rule || "").trim(),
      termsOfService: String(shop.terms_of_service || "").trim(),
      dispatchDaysMn: "Даваа, Лхагва, Бямба гарагт хүргэлтэд гарна",
      hasQpayReference: Boolean(shop.has_qpay),
      deliveryOptions,
    },
    categories,
    bestsellerIds: bestsellers,
    products,
  };

  const outPath = path.join(process.cwd(), "src", "data", "catalog.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2), "utf8");

  const missingImages = products.filter((p) => p.images.length === 0).length;
  console.log(
    `[import] Saved ${products.length} products, ${categories.length} categories, ${deliveryOptions.length} delivery zones (missingImages=${missingImages}) -> ${outPath}`
  );
}

run().catch((err) => {
  console.error("[import] FAILED:", err);
  process.exit(1);
});
