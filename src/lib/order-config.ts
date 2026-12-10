import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  feeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Exact 5 delivery zones verified from zoolen.mn (Zochil shop #5637):
 * Dispatch schedule: Даваа, Лхагва, Бямба гарагт хүргэлтэд гарна.
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_zone_a",
    nameMn: "Улаанбаатар А бүс",
    feeMnt: 7000,
    estimatedTimeMn: "Хүргэлтэд гарсан өдрөөс 24 цагийн дотор",
    coverageMn:
      "Урагшаа Зайсан, Яармаг, Хойшоо 7 буудал, Баруун Толгойт, Зүүн Амгалан гэсэн цэгүүдээр хязгаарлагдах хотын төвөөс 7 км радиус.",
    districts: [
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Хан-Уул дүүрэг (Зайсан, Яармаг)",
      "Баянгол дүүрэг",
      "Сонгинохайрхан дүүрэг (Толгойт хүртэл)",
    ],
  },
  {
    code: "ub_zone_b",
    nameMn: "Улаанбаатар Б бүс",
    feeMnt: 9000,
    estimatedTimeMn: "Хүргэлтэд гарсан өдрөөс 2–3 хоногт",
    coverageMn:
      "А бүсээс цаашхи хотын төвөөс 12 км хүртэлх суурьшлын бүс. Зуслангийн бүс хамаарахгүй.",
    districts: [
      "Нисэх / Буянт-Ухаа",
      "Шархад / Улиастай",
      "Дарь-Эх / Дамбадаржаа",
      "Баянхошуу / Орбит",
      "Бусад Б бүс (12 км хүртэл)",
    ],
  },
  {
    code: "countryside_1",
    nameMn: "Орон нутаг 1 бүс",
    feeMnt: 10000,
    estimatedTimeMn: "Хүргэлтэд гарсан өдрөөс 3–7 хоногт",
    coverageMn:
      "Налайх, Багануур, Багахангай, Төв, Дархан, Орхон, Булган, Говьсүмбэр, Дорноговь (Замын-Үүд).",
    districts: [
      "Налайх / Багануур / Багахангай",
      "Төв аймаг",
      "Дархан-Уул",
      "Орхон (Эрдэнэт)",
      "Булган",
      "Говьсүмбэр",
      "Дорноговь (Замын-Үүд)",
    ],
  },
  {
    code: "countryside_2",
    nameMn: "Орон нутаг 2 бүс",
    feeMnt: 12000,
    estimatedTimeMn: "Хүргэлтэд гарсан өдрөөс 3–7 хоногт",
    coverageMn:
      "Дорнод, Сүхбаатар, Хэнтий, Баянхонгор, Архангай, Дундговь, Өмнөговь (Цогтцэций), Өвөрхангай, Сэлэнгэ, Хөвсгөл.",
    districts: [
      "Дорнод",
      "Сүхбаатар",
      "Хэнтий",
      "Баянхонгор",
      "Архангай",
      "Дундговь",
      "Өмнөговь (Цогтцэций)",
      "Өвөрхангай",
      "Сэлэнгэ",
      "Хөвсгөл",
    ],
  },
  {
    code: "countryside_3",
    nameMn: "Орон нутаг 3 бүс",
    feeMnt: 17000,
    estimatedTimeMn: "Хүргэлтэд гарсан өдрөөс 3–7 хоногт",
    coverageMn: "Говь-Алтай, Завхан, Ховд, Баян-Өлгий, Увс.",
    districts: ["Говь-Алтай", "Завхан", "Ховд", "Баян-Өлгий", "Увс"],
  },
];

export const DISPATCH_SCHEDULE_MN = "Даваа, Лхагва, Бямба гарагт хүргэлтэд гарна";

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    descriptionMn: "Төлбөр хүргэлтийн төлбөрийн хамт 100% баталгаажихыг хүлээж байна (3 хоногт цуцлагдана).",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай баталгаажлаа.",
  },
  {
    code: "preparing",
    stepIndex: 3,
    labelMn: "Савлагаа бэлтгэж буй",
    descriptionMn: "Таны органик бүтээгдэхүүнийг нямбай савлаж бэлтгэж байна.",
  },
  {
    code: "scheduled_dispatch",
    stepIndex: 4,
    labelMn: "Хүргэлтийн хуваарьт орсон",
    descriptionMn: "Дараагийн Даваа / Лхагва / Бямба гарагийн хүргэлтэд бүртгэгдлээ.",
  },
  {
    code: "out_for_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлтэд гарсан",
    descriptionMn: "Захиалга таны сонгосон бүсийн дагуу хүргэлтэд гарлаа.",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Захиалга хэрэглэгчид амжилттай хүрлээ.",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    descriptionMn: "Захиалга цуцлагдсан.",
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `ZL-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
