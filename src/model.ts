export type Manufacturer = { name: string; city: string };
export type Retailer = Manufacturer;
export type CulturalPartner = { name: string };
export const maker: Manufacturer = { name: "Dhaka Bites", city: "Dhaka" };
export const studio: CulturalPartner = { name: "Yunomori Cultural Studio" };
export const roles = ["Manufacturer", "Retailer", "Cultural partner"];
export const chapters = [
  "Product",
  "Opportunity",
  "Adaptation",
  "Packaging",
  "Readiness",
  "Voting",
  "Order",
  "Passport",
  "Restock",
];
export type Product = ReturnType<typeof sample>;
export function sample() {
  return {
    name: "Bangladeshi Fuchka",
    category: "Specialty snack",
    flavor: "Tamarind & spices",
    format: "DIY kit",
    ingredients: "Crispy shells, tamarind sauce mix, spices (partial)",
    origin: "Bangladesh",
    destination: "Japan",
    story: "A street food ritual from Dhaka, shared one crispy bite at a time.",
    capacity: "500",
    minimum: "20",
    lead: "14",
    price: "800",
    description:
      "We make traditional Bangladeshi Fuchka kits with crispy shells, a tamarind sauce mix and spices. We want to reach customers in Japan.",
    photo: "/art/dhaka.webp",
    confirmed: true,
  };
}
export const bengali =
  "আমরা মচমচে খোল, তেঁতুলের সসের মিশ্রণ ও মসলা দিয়ে ঐতিহ্যবাহী ফুচকার কিট তৈরি করি। আমরা জাপানের ক্রেতাদের কাছে পৌঁছাতে চাই।";
export const variants = [
  {
    slug: "dhaka",
    name: "Dhaka Original",
    title: "Dhaka Original",
    flavor: "Classic tangy tamarind",
    local: "None",
    pack: "Dhaka box with Japanese insert",
    why: "Use the familiar Dhaka recipe as a baseline. Add illustrated Japanese instructions.",
    check: "Test the translated insert with first-time cooks.",
    production: "Keep the current line and check insert costs.",
    story:
      "A familiar Dhaka street snack travels with a new illustrated guide for its first trip to Beppu.",
    ja: "タマリンドの酸味が楽しめる、ダッカ生まれの手作りフチカキット。",
    bn: "ঢাকার চেনা তেঁতুলের স্বাদ, সঙ্গে জাপানি ভাষায় ছবিসহ নির্দেশিকা।",
  },
  {
    slug: "kabosu",
    name: "Kabosu Onsen",
    title: "Fuchka Onsen",
    flavor: "Kabosu & tamarind",
    local: "Oita kabosu",
    pack: "Beppu souvenir box",
    why: "Pair the tang of tamarind with Oita citrus. Reimagine a filled shell as a tiny hot spring.",
    check: "Taste-test the citrus balance and verify sourcing.",
    production: "Trial a citrus sachet and check shelf life.",
    story:
      "Oita’s kabosu citrus meets Dhaka’s tangy tamarind. A hollow shell holds a little pool of sauce, just like Fuchi’s tiny bath in Beppu.",
    ja: "ダッカの屋台で親しまれるフチカに、大分のかぼすとタマリンドの酸味を合わせた別府温泉をイメージしたキットです。",
    bn: "ঢাকার তেঁতুলের টকের সঙ্গে ওইতার কাবোসু। ফুচকার খোলে টকজল যেন বেপ্পুর ছোট্ট উষ্ণ প্রস্রবণ।",
  },
  {
    slug: "umami",
    name: "Umami Fuchka",
    title: "Umami Fuchka",
    flavor: "Savory sesame & nori",
    local: "Nori",
    pack: "Indigo wave gift box",
    why: "Try a savory filling while keeping the crisp shell and hands-on ritual.",
    check: "Verify ingredients, allergens and flavor acceptance.",
    production: "Prototype a new dry seasoning blend.",
    story:
      "An experimental savory kit pairs the crisp shell from Dhaka with a new seasoning idea inspired by Japanese cooking.",
    ja: "ダッカのサクサクしたフチカに、ごまと海苔のうま味を合わせる試作キットです。",
    bn: "ঢাকার মচমচে ফুচকায় তিল ও নোরির স্বাদ নিয়ে একটি পরীক্ষামূলক ভাবনা।",
  },
];
// The demo recognizes only facts written in the two prepared descriptions.
export function factsFromDescription(text: string): Partial<Product> {
  if (text.trim() === sample().description)
    return {
      name: "Bangladeshi Fuchka",
      format: "Kit",
      ingredients: "Crispy shells, tamarind sauce mix, spices",
      destination: "Japan",
    };
  if (text.trim() === bengali)
    return {
      name: "ফুচকা",
      format: "কিট",
      ingredients: "মচমচে খোল, তেঁতুলের সসের মিশ্রণ ও মসলা",
      destination: "জাপান",
    };
  return {};
}
export type ProductVariant = (typeof variants)[number] & {
  portion: string;
  retail: number;
  feasible: boolean;
};
export type ProductPassport = { variant: ProductVariant; version: number };
export type RetailerBrief = {
  quantity: number;
  max: number;
  category: string;
  audience: string;
  format: string;
  interest: string;
};
export const retailerOpportunities = [
  {
    id: "yunomori",
    name: "Yunomori Gifts",
    categoryLabel: "Souvenir boutique",
    pitch:
      "A compact souvenir kit could give visitors a taste of Dhaka to take home.",
    image: "/art/shop.webp",
    imageAlt: "Illustrated Beppu gift shop",
    brief: {
      quantity: 30,
      max: 900,
      category: "International specialty snack",
      audience: "Visitors looking for a memorable regional gift",
      format: "Compact, giftable DIY kit",
      interest: "A connection to local food culture",
    },
  },
  {
    id: "don-quijote",
    name: "Don Quijote",
    categoryLabel: "Discount retail prospect",
    pitch:
      "A crisp shell and a clear three-step guide could make the kit easy to discover and try.",
    image: "/art/kabosu.webp",
    imageAlt: "Fuchka Onsen concept packaging",
    brief: {
      quantity: 80,
      max: 850,
      category: "International snack kit",
      audience: "shoppers browsing for snacks and gifts",
      format: "Shelf-ready box with illustrated Japanese instructions",
      interest: "A distinctive product at an accessible price",
    },
  },
  {
    id: "komichi",
    name: "Komichi Market",
    categoryLabel: "Independent food shop",
    pitch:
      "A small tasting pilot could help staff introduce the snack and collect feedback on the citrus pairing.",
    image: "/art/food.webp",
    imageAlt: "Illustration of prepared fuchka",
    brief: {
      quantity: 24,
      max: 1050,
      category: "Small-batch specialty food",
      audience: "local shoppers exploring new flavors",
      format: "Small tasting batch with a recipe card",
      interest: "A producer story staff can share during tastings",
    },
  },
] as const;
export type RetailerId = (typeof retailerOpportunities)[number]["id"];

export function activeRetailer(collection: Collection) {
  return (
    retailerOpportunities.find(
      (option) => option.id === collection.retailerId,
    ) ?? retailerOpportunities[0]
  );
}

export type LicensingRecord = {
  status: "Independent" | "Submitted" | "Demo approved";
  version: number;
};
export type ReadinessItem = { label: string; status: string };
export type ConsumerFeedback = {
  id: string;
  variant: number;
  comment: string;
  kind: "vote" | "passport";
};
export type Inventory = {
  delivered: number;
  sold: number;
  remaining: number;
  rate: number;
};
export type PurchaseOrder = {
  quantity: number;
  price: number;
  variant: number;
  version: number;
  status: "Submitted" | "Confirmed" | "In production" | "Delivered";
};
export type Collection = {
  profile: Product;
  brief: RetailerBrief;
  retailerId?: RetailerId;
  retailerBriefs?: Partial<Record<RetailerId, RetailerBrief>>;
  proposed: boolean;
  variants: ProductVariant[];
  selected: number;
  preferred: number | null;
  versions: number[];
  licensing: LicensingRecord[];
  approved: boolean;
  checks: Record<string, string>;
  orders: PurchaseOrder[];
  sold: number;
  feedback: string;
  seasonal: boolean;
  room: string;
};
export function newRoom() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
export function initial(): Collection {
  return {
    profile: sample(),
    retailerId: "yunomori",
    brief: { ...retailerOpportunities[0].brief },
    retailerBriefs: {},
    proposed: false,
    variants: variants.map((v) => ({
      ...v,
      portion: "12 shells",
      retail: 1500,
      feasible: true,
    })),
    selected: 1,
    preferred: null,
    versions: [1, 1, 1],
    licensing: variants.map(() => ({ status: "Independent", version: 1 })),
    approved: false,
    checks: {},
    orders: [],
    sold: 0,
    feedback: "",
    seasonal: false,
    room: newRoom(),
  };
}
export function inventory(c: Collection): Inventory {
  const delivered = c.orders.reduce(
    (sum, o) => sum + (o.status === "Delivered" ? o.quantity : 0),
    0,
  );
  return {
    delivered,
    sold: c.sold,
    remaining: delivered - c.sold,
    rate: delivered ? Math.round((100 * c.sold) / delivered) : 0,
  };
}
export function orderError(c: Collection, q: number, price: number) {
  if (!c.approved || !c.variants[c.selected].feasible)
    return "Confirm feasible variants in Adaptation first.";
  if (c.orders.length && c.orders.at(-1)?.status !== "Delivered")
    return "Record delivery before reordering.";
  if (
    !c.profile.confirmed ||
    !Number(c.profile.capacity) ||
    !Number(c.profile.minimum) ||
    !Number(c.profile.lead)
  )
    return "Confirm capacity, minimum and lead time in Product.";
  if (
    !Number.isInteger(q) ||
    q < Number(c.profile.minimum) ||
    q > Number(c.profile.capacity)
  )
    return "Enter " + c.profile.minimum + "–" + c.profile.capacity + " boxes.";
  if (!Number.isInteger(price) || price < 1 || price > c.brief.max)
    return "Enter ¥1–" + c.brief.max + " per box.";
  return "";
}
export const money = (n: number) => "¥" + n.toLocaleString("en-US");
export const pic = (n: number) => "/art/" + variants[n].slug + ".webp";
export function readiness(c: Collection) {
  const p = c.profile,
    v = c.variants[c.selected],
    rights = c.licensing[c.selected];
  const yes = "Information provided",
    no = "Missing information",
    review = "Requires professional review",
    na = "Not applicable";
  const groups: Record<string, ReadinessItem[]> = {};
  function row(group: string, label: string, status: string, custom = true) {
    (groups[group] ??= []).push({
      label,
      status: custom && c.checks[label] ? yes : status,
    });
  }
  const a = "Product information",
    b = "Documentation",
    d = "Localization",
    e = "Cultural permissions",
    f = "Commercial preparation";
  row(a, "Full ingredient list", no);
  row(a, "Manufacturer details", yes, false);
  row(a, "Product specifications", p.format && v.portion ? yes : no, false);
  row(a, "Country of origin", p.origin ? yes : no, false);
  row(a, "Packaging dimensions", no);
  row(b, "Shelf-life evidence", no);
  row(b, "Ingredients and allergens", review, false);
  row(b, "Import paperwork", review, false);
  row(b, "Importer details", no);
  row(b, "Transport plan", no);
  row(d, "Japanese description", yes, false);
  row(d, "Preparation instructions", yes, false);
  row(d, "Label review", review, false);
  row(d, "Shelf requirements", no);
  row(d, v.check, no);
  row(e, "Proposed artwork", yes, false);
  row(
    e,
    "Rights-holder review",
    rights.status === "Independent"
      ? na
      : rights.status === "Demo approved"
        ? "Demo approval recorded"
        : no,
    false,
  );
  row(
    e,
    "Usage restrictions",
    rights.status === "Independent"
      ? na
      : rights.status === "Demo approved"
        ? yes
        : no,
    false,
  );
  row(f, "Wholesale price", +p.price ? yes : no, false);
  row(f, "Pilot quantity", c.brief.quantity ? yes : no, false);
  row(
    f,
    "Production capacity",
    p.confirmed && +p.capacity >= c.brief.quantity ? yes : no,
    false,
  );
  row(f, "Production lead time", +p.lead ? yes : no, false);
  const items = Object.values(groups)
    .flat()
    .filter((i) => i.status !== na);
  const pending = items.filter((i) => i.status === no || i.status === review);
  return {
    groups,
    pending,
    total: items.length,
    done: items.length - pending.length,
  };
}
