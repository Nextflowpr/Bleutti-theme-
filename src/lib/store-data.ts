import portable from "@/assets/portable.webp.asset.json";
import home from "@/assets/home-battery.webp.asset.json";
import solar from "@/assets/solar.webp.asset.json";
import compact from "@/assets/compact.webp.asset.json";
import hero from "@/assets/home.webp.asset.json";
import heroSmall from "@/assets/home-small.webp.asset.json";
import rv from "@/assets/rv.webp.asset.json";
import camping from "@/assets/camping.webp.asset.json";
import cabin from "@/assets/cabin.webp.asset.json";
import garden from "@/assets/garden.webp.asset.json";
import rvLarge from "@/assets/rv-large.webp.asset.json";
import gardenLarge from "@/assets/garden-large.webp.asset.json";
export const brand = "VOLTERRA";
export const images = {
  portable: portable.url,
  home: home.url,
  solar: solar.url,
  compact: compact.url,
  hero: hero.url,
  heroSmall: heroSmall.url,
  rv: rv.url,
  camping: camping.url,
  cabin: cabin.url,
  garden: garden.url,
  rvLarge: rvLarge.url,
  gardenLarge: gardenLarge.url,
};
export type Product = {
  id: string;
  name: string;
  category: string;
  watts: number;
  wh: number;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  image: string;
  badge: string;
  description: string;
};
export const products: Product[] = [
  {
    id: "terra-2k",
    name: "Terra 2K",
    category: "Portable",
    watts: 2400,
    wh: 2048,
    price: 1299,
    oldPrice: 1799,
    rating: 4.9,
    reviews: 328,
    image: images.portable,
    badge: "HOT",
    description:
      "Big power. A smaller footprint. Reliable energy for your home essentials and your next adventure.",
  },
  {
    id: "home-4k",
    name: "Home 4K",
    category: "Home",
    watts: 4000,
    wh: 4096,
    price: 2499,
    oldPrice: 3299,
    rating: 4.9,
    reviews: 156,
    image: images.home,
    badge: "NEW",
    description:
      "Keep home feeling like home. Quiet, powerful backup for the everyday essentials that matter most.",
  },
  {
    id: "solar-400",
    name: "SolarFlow 400",
    category: "Solar",
    watts: 400,
    wh: 0,
    price: 499,
    oldPrice: 699,
    rating: 4.8,
    reviews: 214,
    image: images.solar,
    badge: "SAVE $200",
    description:
      "Turn more sunshine into clean energy with our foldable high-efficiency solar panel.",
  },
  {
    id: "terra-mini",
    name: "Terra Mini",
    category: "Portable",
    watts: 600,
    wh: 512,
    price: 349,
    oldPrice: 499,
    rating: 4.8,
    reviews: 482,
    image: images.compact,
    badge: "BEST VALUE",
    description:
      "Your everyday escape companion. Lightweight portable power wherever life takes you.",
  },
  {
    id: "terra-1k",
    name: "Terra 1K",
    category: "Portable",
    watts: 1800,
    wh: 1024,
    price: 799,
    oldPrice: 1099,
    rating: 4.8,
    reviews: 196,
    image: images.portable,
    badge: "",
    description:
      "A versatile balance of capacity and portability for weekends away and everyday backup.",
  },
  {
    id: "home-8k",
    name: "Home 8K",
    category: "Home",
    watts: 6000,
    wh: 8192,
    price: 4499,
    oldPrice: 5999,
    rating: 4.9,
    reviews: 84,
    image: images.home,
    badge: "NEW",
    description: "Extended home backup with room to grow. More energy for a more resilient home.",
  },
  {
    id: "solar-200",
    name: "SolarFlow 200",
    category: "Solar",
    watts: 200,
    wh: 0,
    price: 299,
    oldPrice: 399,
    rating: 4.7,
    reviews: 132,
    image: images.solar,
    badge: "",
    description: "Lightweight foldable solar charging made for adventures under open skies.",
  },
  {
    id: "drive-charge",
    name: "DriveCharge 600",
    category: "Chargers",
    watts: 600,
    wh: 0,
    price: 249,
    oldPrice: 349,
    rating: 4.8,
    reviews: 67,
    image: images.compact,
    badge: "NEW",
    description: "Recharge on the road with a compact vehicle charging companion.",
  },
];
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
export const appliances = [
  { id: "fridge", name: "Fridge", watts: 150 },
  { id: "router", name: "Router", watts: 10 },
  { id: "lights", name: "Lights", watts: 30 },
  { id: "laptop", name: "Laptop", watts: 60 },
  { id: "tv", name: "TV", watts: 100 },
  { id: "cpap", name: "CPAP", watts: 40 },
];
export const runtimeHours = (wh: number, watts: number) =>
  watts > 0 ? Math.round(((wh * 0.85) / watts) * 10) / 10 : 0;
export const subtotal = (cart: { id: string; quantity: number }[]) =>
  cart.reduce(
    (sum, item) => sum + (products.find((p) => p.id === item.id)?.price ?? 0) * item.quantity,
    0,
  );
export const faq = [
  [
    "How long can a power station run my appliances?",
    "Runtime depends on battery capacity and your appliance’s wattage. Use the calculator above for an estimate, including an allowance for energy conversion. Actual performance varies with temperature and usage.",
  ],
  [
    "Can I charge my power station with solar panels?",
    "Yes. Compatible solar panels connect directly to the solar input. Check the voltage and input limits on the product specifications before connecting a panel.",
  ],
  [
    "Where do you ship?",
    "This preview shows a US storefront. Shipping destinations, delivery times, and charges will be confirmed when the store is connected.",
  ],
  [
    "What does the 5-year warranty cover?",
    "The proposed warranty covers manufacturing defects under normal use. Final coverage and exclusions will be available with the live store.",
  ],
  [
    "Are your power stations safe to use indoors?",
    "Battery power stations do not produce exhaust. Keep the unit dry and ventilated, follow its manual, and never exceed its output rating.",
  ],
  [
    "What is your return policy?",
    "Return eligibility and the return window will be provided before the store begins accepting orders.",
  ],
];
export const guides = [
  {
    id: "home-backup",
    title: "Your first step toward a power-ready home",
    category: "HOME BACKUP",
    image: images.heroSmall,
    time: 6,
  },
  {
    id: "off-grid",
    title: "Less planning. More getting out there.",
    category: "LIFE OUTDOORS",
    image: images.rv,
    time: 5,
  },
  {
    id: "solar-basics",
    title: "A little sunshine. A lot of possibilities.",
    category: "SOLAR ENERGY",
    image: images.garden,
    time: 4,
  },
];
