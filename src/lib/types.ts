export type CollectionKey =
  | "booming-blooms"
  | "seabuckthorn"
  | "gentle-cleansing"
  | "herbal-hair"
  | "niche-treatments";

export interface CategoryRecord {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  isFeatured: boolean;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  sku: string;
  categoryId: number;
  categoryIds: number[];
  categoryName: string;
  collectionKey: CollectionKey;
  ingredients: string[];
  price: number;
  salePrice: number | null;
  discountPercent: number | null;
  currency: "MNT";
  images: string[];
  shortDescription: string;
  description: string;
  options: ProductOption[];
  isFeatured: boolean;
  isSet: boolean;
  isPreorder: boolean;
  verifiedOrderCount: number;
  createdAt: string;
  updatedAt: string;
}

export type DeliveryZoneCode =
  | "ub_zone_a"
  | "ub_zone_b"
  | "countryside_1"
  | "countryside_2"
  | "countryside_3";

export interface DeliveryOptionData {
  id: number;
  code: DeliveryZoneCode;
  title: string;
  description: string;
  feeMnt: number;
}

export interface CatalogData {
  importedAt: string;
  sourceDomain: string;
  sourceShopId: number;
  shop: {
    name: string;
    mongolianName: string;
    taglineMn: string;
    description: string;
    logo: string;
    remoteLogo: string | null;
    phone: string;
    email: string;
    address: string;
    facebookUrl: string;
    instagramUrl: string;
    paymentPolicy: string;
    deliveryPolicy: string;
    termsOfService: string;
    dispatchDaysMn: string;
    hasQpayReference: boolean;
    deliveryOptions: DeliveryOptionData[];
  };
  categories: CategoryRecord[];
  bestsellerIds: number[];
  products: ProductRecord[];
}

export interface CartItem {
  productId: number;
  quantity: number;
  selectedOption?: string;
}

export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "preparing"
  | "scheduled_dispatch"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type EbarimtType = "individual" | "organization";
export type PaymentMethodCode = "qpay" | "bank_transfer";

export interface CustomerProfile {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  addressLine: string;
  notes?: string;
}

export interface QPayInvoicePreview {
  invoiceId: string;
  mode: "live" | "architecture_preview";
  merchantInvoiceCode: string;
  amountMnt: number;
  qrText: string;
  qrImageUrl?: string | null;
  deepLinks: Array<{ name: string; description: string; link: string }>;
  status: "pending" | "paid" | "expired";
  createdAt: string;
}

export interface EbarimtReceiptPreview {
  receiptId: string;
  mode: "live" | "architecture_preview";
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  ddtd: string;
  lotteryNumber: string | null;
  qrData: string;
  totalAmountMnt: number;
  vatAmountMnt: number;
  issuedAt: string;
  status: "issued" | "pending_posapi_config";
}

export interface StoredOrder {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatusCode;
  statusHistory: Array<{ status: OrderStatusCode; timestamp: string; note: string }>;
  items: Array<{
    productId: number;
    name: string;
    collectionKey: CollectionKey;
    image: string | null;
    selectedOption?: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }>;
  subtotalMnt: number;
  deliveryZone: DeliveryZoneCode;
  deliveryZoneTitle: string;
  deliveryFeeMnt: number;
  totalMnt: number;
  paymentMethod: PaymentMethodCode;
  paymentStatus: "unpaid" | "paid";
  qpayInvoice?: QPayInvoicePreview;
  ebarimt: EbarimtReceiptPreview;
  customer: CustomerProfile;
  dispatchSchedule: string;
  estimatedDelivery: string;
}
