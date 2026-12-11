/**
 * Single source of truth for Lesley's site content.
 * Edit this file to add photos, products, links and approved statistics.
 * Never add follower counts, engagement rates, discount codes or claims that
 * Lesley has not provided and approved.
 */

export const site = {
  name: "Lesley",
  fullName: "Lesley Izquierdo",
  handle: "@lesley_left",
  location: "South Florida",
  tagline: "Model. Creator. Individuality.",
  footerTagline: "Fashion. Beauty. Lifestyle. Creativity.",
  description:
    "Exploring fashion, beauty and lifestyle through creativity, confidence and authentic self-expression.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://leslyworld.vercel.app",
  socials: {
    instagram: "https://www.instagram.com/lesley_left/",
    tiktok: "https://www.tiktok.com/@lesley_left",
    linktree: "https://linktr.ee/lesley_left",
  },
  credit: { name: "Nexora Digital LLC", url: "https://www.nexoradigital.live/" },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/collaborations", label: "Collaborations" },
  { href: "/shop", label: "Shop My Favorites" },
  { href: "/social", label: "Social" },
  { href: "/media-kit", label: "Media Kit" },
  { href: "/contact", label: "Contact" },
];

/* ───────────────────────── Comp card (from Lesley's own comp card) ───────────────────────── */
export const measurements = [
  { label: "Height", value: "5′5″" },
  { label: "Bust", value: "36″" },
  { label: "Waist", value: "26.5″" },
  { label: "Hips", value: "39″" },
  { label: "Dress", value: "S" },
];

/* ───────────────────────── Photography ───────────────────────── */
export type PortfolioCategory =
  | "Fashion"
  | "Editorial"
  | "Lifestyle"
  | "Beauty"
  | "Commercial"
  | "Creative Campaigns"
  | "Behind the Scenes";

export const portfolioCategories: PortfolioCategory[] = [
  "Fashion",
  "Editorial",
  "Lifestyle",
  "Beauty",
  "Commercial",
  "Creative Campaigns",
  "Behind the Scenes",
];

export type MediaItem = {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  categories: PortfolioCategory[];
  w: number;
  h: number;
};

const P = "/media/photos/";
const V = "/media/video/";

export const portfolio: MediaItem[] = [
  { id: "green-tile", type: "image", src: P + "green-tile-editorial.jpg", alt: "Lesley in a taupe off-shoulder dress against green tile", caption: "Off-shoulder study, green tile", categories: ["Editorial", "Fashion"], w: 884, h: 1270 },
  { id: "runway-ooo", type: "video", src: V + "runway-origin-of-oceans.mp4", poster: V + "runway-origin-of-oceans.jpg", alt: "Lesley opening the Origin of Oceans show on the runway", caption: "Opening for Origin of Oceans, Vicarious Fashion Show, Art Basel 2026", categories: ["Fashion", "Creative Campaigns"], w: 720, h: 960 },
  { id: "orange-set", type: "image", src: P + "orange-set-lounge.jpg", alt: "Lesley in an orange two-piece set on a green velvet sofa", caption: "Tangerine set, evening lounge", categories: ["Fashion", "Lifestyle"], w: 928, h: 1172 },
  { id: "comp-headshot", type: "image", src: P + "comp-headshot.jpg", alt: "Lesley digitals: headshot", caption: "Digitals: headshot", categories: ["Commercial", "Beauty"], w: 695, h: 817 },
  { id: "zero-ad", type: "video", src: V + "zero-ad-premiere.mp4", poster: V + "zero-ad-premiere.jpg", alt: "Lesley on the golden carpet at the Zero A.D. premiere", caption: "Golden carpet, Zero A.D. premiere", categories: ["Fashion", "Lifestyle"], w: 720, h: 1280 },
  { id: "glam-chair", type: "image", src: P + "glam-chair-barefaced.jpg", alt: "Lesley in the glam chair checking her makeup in a hand mirror", caption: "Glam chair, show day", categories: ["Beauty", "Behind the Scenes"], w: 1320, h: 1760 },
  { id: "comp-profile", type: "image", src: P + "comp-profile.jpg", alt: "Lesley digitals: profile", caption: "Digitals: profile", categories: ["Commercial"], w: 596, h: 597 },
  { id: "vicarious", type: "video", src: V + "vicarious-carpet.mp4", poster: V + "vicarious-carpet.jpg", alt: "Lesley at the Vicarious Fashion Show step-and-repeat", caption: "Step-and-repeat, The Vicarious Fashion Show", categories: ["Fashion", "Behind the Scenes"], w: 720, h: 960 },
  { id: "pilates", type: "image", src: P + "pilates-studio.jpg", alt: "Lesley in a red set taking a mirror photo at a Pilates studio", caption: "Reformer morning", categories: ["Lifestyle"], w: 742, h: 1348 },
  { id: "kitchen", type: "video", src: V + "kitchen-comp-card.mp4", poster: V + "kitchen-comp-card.jpg", alt: "Lesley shooting her own comp card at home with a tripod and ring light", caption: "The self-shot comp card", categories: ["Behind the Scenes"], w: 720, h: 960 },
  { id: "casting", type: "image", src: P + "casting-day-31.jpg", alt: "Lesley at a casting wearing number 31", caption: "Casting day, #31", categories: ["Behind the Scenes"], w: 854, h: 1360 },
  { id: "comp-full", type: "image", src: P + "comp-full-length.jpg", alt: "Lesley digitals: full length", caption: "Digitals: full length", categories: ["Commercial"], w: 498, h: 817 },
  { id: "finale", type: "video", src: V + "runway-finale.mp4", poster: V + "runway-finale.jpg", alt: "Show finale with confetti", caption: "Finale, Art Basel week", categories: ["Creative Campaigns", "Behind the Scenes"], w: 720, h: 960 },
  { id: "flapper", type: "image", src: P + "backstage-flapper-selfie.jpg", alt: "Backstage selfie in 1920s-inspired styling", caption: "Backstage, 1920s glam", categories: ["Beauty", "Behind the Scenes"], w: 1400, h: 1867 },
  { id: "flatlay", type: "image", src: P + "shoot-day-flatlay.jpg", alt: "Shoot-day flat lay of heels, lip products, cap and phone", caption: "Shoot-day essentials", categories: ["Lifestyle", "Behind the Scenes"], w: 1290, h: 1720 },
  { id: "backstage", type: "video", src: V + "backstage-glam.mp4", poster: V + "backstage-glam.jpg", alt: "Backstage glam selfie video", caption: "Backstage before the show", categories: ["Behind the Scenes", "Beauty"], w: 720, h: 960 },
  { id: "white-knit-1", type: "image", src: P + "white-knit-street-1.jpg", alt: "Lesley in a white open-knit top and white trousers on a sunny street", caption: "All white, afternoon in the city", categories: ["Fashion", "Lifestyle"], w: 658, h: 1212 },
  { id: "mosaic-portrait", type: "image", src: P + "mosaic-glam-portrait.jpg", alt: "Glam portrait of Lesley in a black one-shoulder dress in a mosaic room", caption: "Soft glam, mosaic room", categories: ["Beauty", "Editorial"], w: 842, h: 1312 },
  { id: "white-knit-2", type: "image", src: P + "white-knit-street-2.jpg", alt: "Lesley holding an iced coffee in a white knit look", caption: "Coffee run, all white", categories: ["Fashion", "Lifestyle"], w: 656, h: 1142 },
  { id: "mosaic-sunglasses", type: "image", src: P + "mosaic-glam-sunglasses.jpg", alt: "Lesley in oval sunglasses and a black one-shoulder dress", caption: "Oval frames, black one-shoulder", categories: ["Fashion", "Editorial"], w: 874, h: 1348 },
  { id: "white-knit-3", type: "image", src: P + "white-knit-street-3.jpg", alt: "Lesley walking in a white knit look and black kitten heels", caption: "Mid-stride", categories: ["Fashion"], w: 666, h: 1062 },
  { id: "mosaic-low", type: "image", src: P + "mosaic-glam-low-angle.jpg", alt: "Low-angle glam selfie in a mosaic room", caption: "Glam, low angle", categories: ["Beauty"], w: 908, h: 1264 },
  { id: "comp-pose", type: "image", src: P + "comp-pose.jpg", alt: "Lesley digitals: pose", caption: "Digitals: pose", categories: ["Commercial"], w: 596, h: 597 },
];

/* ───────────────────────── Videos (Social / Reels) ───────────────────────── */
export const reels = [
  { id: "runway", src: V + "runway-origin-of-oceans.mp4", poster: V + "runway-origin-of-oceans.jpg", title: "Runway debut", meta: "Origin of Oceans · Art Basel 2026", tag: "Modeling" },
  { id: "premiere", src: V + "zero-ad-premiere.mp4", poster: V + "zero-ad-premiere.jpg", title: "My first golden carpet", meta: "Zero A.D. premiere", tag: "Lifestyle" },
  { id: "backstage", src: V + "backstage-glam.mp4", poster: V + "backstage-glam.jpg", title: "Backstage glam", meta: "Show day", tag: "Beauty" },
  { id: "carpet", src: V + "vicarious-carpet.mp4", poster: V + "vicarious-carpet.jpg", title: "Step-and-repeat", meta: "The Vicarious Fashion Show", tag: "Fashion" },
  { id: "venue", src: V + "venue-walkthrough.mp4", poster: V + "venue-walkthrough.jpg", title: "Before the doors open", meta: "Venue walkthrough", tag: "Behind the scenes" },
  { id: "finale", src: V + "runway-finale.mp4", poster: V + "runway-finale.jpg", title: "The finale", meta: "Confetti and celebration", tag: "Modeling" },
  { id: "kitchen", src: V + "kitchen-comp-card.mp4", poster: V + "kitchen-comp-card.jpg", title: "Shooting my own comp card", meta: "Tripod, ring light, kitchen", tag: "Behind the scenes" },
  { id: "rehearsal", src: V + "casting-rehearsal.mp4", poster: V + "casting-rehearsal.jpg", title: "Rehearsal", meta: "Learning the walk", tag: "Behind the scenes" },
];

/* ───────────────────────── Milestones (from Lesley's own captions) ───────────────────────── */
export type Milestone = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  alt: string;
  image?: string;
  video?: string;
  poster?: string;
  inset?: { src: string; alt: string; label: string };
};

export const milestones: Milestone[] = [
  {
    id: "casting",
    kicker: "The casting",
    title: "A tripod, a light and a kitchen.",
    body: "The day she heard about the casting call, Lesley set up a tripod and a single light in her kitchen and shot her own comp card. The next day she walked into the casting at HGAB Studios.",
    video: V + "kitchen-comp-card.mp4",
    poster: V + "kitchen-comp-card.jpg",
    alt: "Lesley's phone on a tripod beside a ring light, set up to shoot her own comp card",
    inset: { src: P + "casting-day-31.jpg", alt: "Lesley at the casting the next day, wearing number 31", label: "The next day · #31" },
  },
  {
    id: "runway",
    kicker: "Art Basel, Miami 2026",
    title: "Runway debut — and opening the show.",
    body: "With no prior modeling experience and no runway coach, Lesley walked her first show at The Vicarious Fashion Show during Miami Art Basel and opened for Origin of Oceans by designer Kathleen Bily.",
    video: V + "runway-origin-of-oceans.mp4",
    poster: V + "runway-origin-of-oceans.jpg",
    alt: "Lesley walking the runway",
  },
  {
    id: "premiere",
    kicker: "December 2026",
    title: "A first movie premiere.",
    body: "Her first golden carpet, at the premiere of Zero A.D. from Angel Studios — an evening she shared with her friend Lizbetth.",
    video: V + "zero-ad-premiere.mp4",
    poster: V + "zero-ad-premiere.jpg",
    alt: "Lesley at the Zero A.D. premiere",
  },
];

export const runwayCredits = [
  { role: "Designer", name: "Kathleen Bily", href: "https://www.instagram.com/kathleenbily/" },
  { role: "Brand", name: "Origin of Oceans", href: "https://www.instagram.com/originofoceans/" },
  { role: "Show", name: "The Vicarious Fashion Show", href: "https://www.instagram.com/thevicariousfashionshow/" },
  { role: "Makeup", name: "Lucie", href: "https://www.instagram.com/lucie.muartist/" },
  { role: "Glam team", name: "The House of Beauty Miami", href: "https://www.instagram.com/thehouseofbeauty.miami/" },
  { role: "Hair", name: "The Mane Group", href: "https://www.instagram.com/themanegroup/" },
  { role: "Runway footage", name: "Joe Matos", href: "https://www.instagram.com/joematosrunway/" },
];

/* ───────────────────────── Brands & relationships ─────────────────────────
 * relationship must stay honest. Only use "Confirmed collaboration" once Lesley confirms terms.
 */
export type Relationship =
  | "Creator program"
  | "Affiliate link"
  | "Storefront"
  | "Product recommendation"
  | "Runway / show"
  | "Appearance";

export type Brand = {
  slug: string;
  name: string;
  category: string;
  relationship: Relationship;
  summary: string;
  body: string[];
  cta: string;
  /** Lesley's original link — routed through /go/[slug] for click tracking, never modified. */
  url?: string;
  image: string;
  imageAlt: string;
  products?: { name: string; note: string }[];
  note?: string;
};

export const brands: Brand[] = [
  {
    slug: "victorias-secret-pink",
    name: "Victoria's Secret & PINK",
    category: "Fashion & Lifestyle",
    relationship: "Creator program",
    summary: "Lesley's curated edit of everyday essentials and little luxuries on the Victoria's Secret & PINK creator platform.",
    body: [
      "Lesley has a creator profile on the Victoria's Secret & PINK creator platform, where she curates the pieces she reaches for — from soft lounge sets to fragrance mists.",
      "Every item below links to her creator page, so purchases are credited to her.",
    ],
    cta: "Shop My VS & PINK Picks",
    url: "https://ambassadors.victoriassecret.com/a/lesley.i",
    image: P + "glam-chair-barefaced.jpg",
    imageAlt: "Lesley in a pink striped robe in the glam chair",
    products: [
      { name: "Push-Up Wireless Bandeau Strapless Bra", note: "Fashion" },
      { name: "White Peach Mango Highlighting Body Oil", note: "Beauty" },
      { name: "100% Cotton Oversized Tee", note: "Everyday" },
      { name: "CozyFlannel Cotton Long Pajama Set", note: "Sleepwear" },
      { name: "Cotton Short-Sleeve Bralette Crop Top", note: "Fashion" },
      { name: "Rose Lace Bra", note: "Fashion" },
      { name: "Amber Romance Fragrance Mist", note: "Fragrance" },
      { name: "Elyse Sweater", note: "Fashion" },
      { name: "CozyFlannel Cotton Sleepshirt", note: "Sleepwear" },
      { name: "Waffle Knit Long-Sleeve Short Pajama Set", note: "Sleepwear" },
      { name: "Waffle-Knit Cotton Tank & Pant Pajama Set", note: "Sleepwear" },
      { name: "Signature Satin Short Piped Robe", note: "Loungewear" },
    ],
  },
  {
    slug: "femometer",
    name: "Femometer",
    category: "Wellness Technology",
    relationship: "Affiliate link",
    summary: "The Femometer Smart Ring Gen2 — a wearable ring designed to provide insights into sleep, activity, heart rate and cycle tracking.",
    body: [
      "A lightweight smart ring that pairs with an app to show trends in sleep, daily activity, heart rate and cycle tracking.",
      "It is a wellness wearable, not a medical device; talk to a healthcare professional about any health decisions.",
    ],
    cta: "Shop Smart Ring",
    url: "https://dada.link/eKdYNv",
    image: P + "pilates-studio.jpg",
    imageAlt: "Lesley at a Pilates studio",
  },
  {
    slug: "dialed-moods",
    name: "Dialed Moods",
    category: "Lifestyle & Wellness",
    relationship: "Product recommendation",
    summary: "Functional beverages, hydration mixes and wellness products.",
    body: [
      "Dialed Moods makes functional drinks, hydration mixes and gummies.",
      "The products below are part of the brand's range. Lesley's personal favorites will be marked once she confirms them.",
    ],
    cta: "Explore Dialed Moods",
    url: "https://dialedmoods.com/",
    image: P + "pilates-studio.jpg",
    imageAlt: "Lesley at a Pilates studio",
    products: [
      { name: "Cognition Elixir", note: "Functional beverage" },
      { name: "Social Elixir Kava Seltzer", note: "Seltzer" },
      { name: "Creatine Gummies", note: "Gummies" },
      { name: "Morning After Electrolyte Mix", note: "Hydration" },
      { name: "Recharge Me Electrolyte Mix", note: "Hydration" },
      { name: "Sea Moss Gummies", note: "Gummies" },
      { name: "Shilajit Gummies", note: "Gummies" },
    ],
    note: "These statements have not been evaluated by the FDA. Products are not intended to diagnose, treat, cure or prevent any disease.",
  },
  {
    slug: "inia",
    name: "INIA",
    category: "Beauty & Self-Care",
    relationship: "Product recommendation",
    summary: "INIA GLOW 4D — a wireless facial LED mask featuring red and near-infrared light technology for at-home skincare routines.",
    body: [
      "A wireless LED mask with red and near-infrared light, made to fit into an at-home skincare routine.",
      "Follow the manufacturer's instructions and safety guidance when using any light-therapy device.",
    ],
    cta: "Shop INIA Beauty",
    url: "https://theinia.com/products/inia-glow-4d-940nm-dual-nir-wireless-led-mask",
    image: P + "comp-headshot.jpg",
    imageAlt: "Lesley headshot",
  },
  {
    slug: "amazon",
    name: "Amazon Storefront",
    category: "Curated Shopping",
    relationship: "Storefront",
    summary: "Discover Lesley's curated Amazon recommendations.",
    body: [
      "Lesley's Amazon finds — the everyday pieces she keeps coming back to.",
      "Featured products will appear here once her approved collection is added.",
    ],
    cta: "Shop My Amazon Finds",
    url: "https://a.co/d/09zgec5r",
    image: P + "shoot-day-flatlay.jpg",
    imageAlt: "Shoot-day flat lay",
    note: "If Lesley participates in the Amazon Associates program: As an Amazon Associate I earn from qualifying purchases.",
  },
  {
    slug: "origin-of-oceans",
    name: "Origin of Oceans",
    category: "Runway",
    relationship: "Runway / show",
    summary: "Opened the Origin of Oceans show by designer Kathleen Bily at The Vicarious Fashion Show during Miami Art Basel 2026.",
    body: [
      "Lesley's runway debut: opening the Origin of Oceans show at The Vicarious Fashion Show during Art Basel week in Miami.",
      "With thanks to Carrie Blackmore for the opportunity and to Fil de Jort for the invite and encouragement to attend the casting.",
    ],
    cta: "View the runway",
    image: P + "green-tile-editorial.jpg",
    imageAlt: "Lesley editorial portrait",
  },
  {
    slug: "zero-ad",
    name: "Zero A.D. Premiere",
    category: "Film premiere",
    relationship: "Appearance",
    summary: "Attended the premiere of Zero A.D. from Angel Studios, in theaters December 11.",
    body: ["Lesley's first movie premiere and first golden carpet, shared with her friend Lizbetth."],
    cta: "Watch the moment",
    image: P + "orange-set-lounge.jpg",
    imageAlt: "Lesley portrait",
  },
];

export const shopBrands = brands.filter((b) => b.url);

/* ───────────────────────── Shop ───────────────────────── */
export const shopCategories = ["All", "Fashion", "Beauty", "Wellness", "Lifestyle", "Amazon Finds", "Self-Care"] as const;

export type ShopItem = {
  name: string;
  brand: string;
  brandSlug: string;
  category: (typeof shopCategories)[number];
  note: string;
};

const vs = brands[0].products!.map<ShopItem>((p) => ({
  name: p.name,
  brand: "Victoria's Secret & PINK",
  brandSlug: "victorias-secret-pink",
  category: p.note === "Beauty" || p.note === "Fragrance" ? "Beauty" : "Fashion",
  note: p.note,
}));

export const shopItems: ShopItem[] = [
  { name: "Smart Ring Gen2", brand: "Femometer", brandSlug: "femometer", category: "Wellness", note: "Wellness technology" },
  { name: "INIA GLOW 4D LED Mask", brand: "INIA", brandSlug: "inia", category: "Self-Care", note: "Red & near-infrared LED mask" },
  { name: "Dialed Moods range", brand: "Dialed Moods", brandSlug: "dialed-moods", category: "Lifestyle", note: "Functional drinks & hydration" },
  { name: "Lesley's Amazon Finds", brand: "Amazon", brandSlug: "amazon", category: "Amazon Finds", note: "Curated storefront" },
  ...vs,
];

/* ───────────────────────── Shop My Looks ───────────────────────── */
export type Look = {
  id: string;
  image: string;
  alt: string;
  title: string;
  w: number;
  h: number;
  hotspots: { x: number; y: number; label: string; detail: string; brandSlug?: string }[];
};

/* Hotspot links stay empty until Lesley confirms the exact pieces she's wearing. */
export const looks: Look[] = [
  {
    id: "all-white",
    image: P + "white-knit-street-2.jpg",
    alt: "Lesley in a white open-knit top and white wide-leg trousers",
    title: "All White Afternoon",
    w: 656,
    h: 1142,
    hotspots: [
      { x: 58, y: 18, label: "Oval sunglasses", detail: "Product link coming soon" },
      { x: 60, y: 45, label: "Open-knit off-shoulder top", detail: "Product link coming soon" },
      { x: 58, y: 78, label: "White wide-leg trousers", detail: "Product link coming soon" },
      { x: 79, y: 96, label: "Black kitten-heel thongs", detail: "Product link coming soon" },
    ],
  },
  {
    id: "tangerine",
    image: P + "orange-set-lounge.jpg",
    alt: "Lesley in an orange two-piece set on a green velvet sofa",
    title: "Tangerine Evening",
    w: 928,
    h: 1172,
    hotspots: [
      { x: 64, y: 40, label: "Plissé crop top", detail: "Product link coming soon" },
      { x: 50, y: 66, label: "Tie-waist skirt", detail: "Product link coming soon" },
      { x: 24, y: 55, label: "Sequin clutch", detail: "Product link coming soon" },
      { x: 9, y: 90, label: "Gold strappy heels", detail: "Product link coming soon" },
    ],
  },
  {
    id: "lounge",
    image: P + "glam-chair-barefaced.jpg",
    alt: "Lesley in a pink striped robe in the glam chair",
    title: "Glam Chair Ready",
    w: 1320,
    h: 1760,
    hotspots: [
      { x: 45, y: 62, label: "Satin robe", detail: "Shop similar on Lesley's VS & PINK page", brandSlug: "victorias-secret-pink" },
      { x: 42, y: 28, label: "Soft glam", detail: "Beauty details coming soon" },
    ],
  },
  {
    id: "studio",
    image: P + "pilates-studio.jpg",
    alt: "Lesley in a red set at a Pilates studio",
    title: "Reformer Morning",
    w: 742,
    h: 1348,
    hotspots: [
      { x: 47, y: 47, label: "Red sculpt set", detail: "Product link coming soon" },
      { x: 42, y: 34, label: "Wellness wearables", detail: "Shop the Femometer Smart Ring", brandSlug: "femometer" },
    ],
  },
];

/* ───────────────────────── Services ───────────────────────── */
export const services = [
  "Fashion modeling",
  "Commercial modeling",
  "Runway",
  "Brand ambassador",
  "Sponsored social content",
  "User-generated content (UGC)",
  "Product photography",
  "Beauty campaigns",
  "Lifestyle campaigns",
  "Event appearances",
  "Creative partnerships",
];

export const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000 – $10,000", "$10,000+", "Product / gifting only", "Not sure yet"];
export const timelines = ["ASAP", "Within 2 weeks", "Within a month", "1–3 months", "Flexible"];

export const disclosure =
  "Some links on this website are affiliate links. I may earn a commission or rewards when you make a qualifying purchase through them.";
