export interface IngredientProfile {
  key: string;
  nameMn: string;
  latinEn: string;
  originMn: string;
  benefitMn: string;
  matchKeywords: string[];
  accentHex: string;
}

export const BOTANICAL_INGREDIENTS: IngredientProfile[] = [
  {
    key: "seabuckthorn",
    nameMn: "Монгол Чацаргана",
    latinEn: "Hippophae rhamnoides",
    originMn: "Эх нутгийн алтан жимс · Омега-7, А, Е, С витамин",
    benefitMn:
      "Монгол орны хуурай, эрс тэрс өвлийн салхинд хуурайшсан арьсны хамгаалалтын давхаргыг нөхөн сэргээж, гүн тэжээл өгнө.",
    matchKeywords: ["чацаргана"],
    accentHex: "#D47B2A",
  },
  {
    key: "blooms",
    nameMn: "Унаган Цэцэгсийн Охь",
    latinEn: "Booming Blooms Complex",
    originMn: "Монгол талын цэцэгс & давхар фазын ийлдэс",
    benefitMn:
      "Арьсыг тайвшруулж, чийгийг гүн түгжин, өглөө оройн арчилгаанд торгон зөөлөн гэрэлтсэн өнгө бэлэглэнэ.",
    matchKeywords: ["цэцэг", "booming blooms"],
    accentHex: "#162032",
  },
  {
    key: "licorice",
    nameMn: "Чихэр Өвс (Glabridin) & Витамин С",
    latinEn: "Glycyrrhiza uralensis",
    originMn: "Эмийн чанарт унаган үндэс + Ниацинамид",
    benefitMn:
      "Меланиний нийлэгжилтийг сааруулж бүх төрлийн нөсөө толбыг бүдгэрүүлэхээс гадна хуурай хуйхыг зөөлөн тайвшруулна.",
    matchKeywords: ["чихэр өвс", "нөсөө"],
    accentHex: "#B57845",
  },
  {
    key: "hyaluronic",
    nameMn: "4D Гиалурон & Эктойн",
    latinEn: "Multi-Weight HA + Ectoin",
    originMn: "Орчин үеийн дермо-инновацийн чийгшүүлэгч",
    benefitMn:
      "Монгол байгалийн тосыг дэвшилтэт чийг хадгалагч молекулуудтай хослуулан арьсыг өдрийн турш чийглэг байлгана.",
    matchKeywords: ["гиалурон", "эктойн", "тоник", "цэвэрлэгч"],
    accentHex: "#2F5E72",
  },
  {
    key: "herbs",
    nameMn: "Халгай, Буудайн Соёолж & Овъёос",
    latinEn: "Urtica dioica · Avena sativa",
    originMn: "Байгалийн ургамлын хуйх ба үс арчилгаа",
    benefitMn:
      "Тослог болон хуурай хуйхны тэнцвэрийг химийн хүнд бодисгүйгээр сэргээж, үсийг бат бөх, зөөлөн гялалзуулна.",
    matchKeywords: ["халгай", "соёолж", "овъёос", "шампунь"],
    accentHex: "#3B523E",
  },
];
