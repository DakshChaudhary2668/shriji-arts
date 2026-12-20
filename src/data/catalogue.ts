import data from "./catalogue.json";
import type { Product } from "@/types/commerce";
export const products: Product[] = data;
export const collections = [
  {
    slug: "spiritual",
    name: "Spiritual",
    description:
      "Sacred idols and sculptures for moments of peace and devotion.",
    image: "/images/collections/spiritual-v3.webp",
  },
  {
    slug: "home-decor",
    name: "Home Décor",
    description: "Thoughtful accents that make an everyday space your own.",
    image: "/images/collections/home-decor-v2.webp",
  },
  {
    slug: "gifting",
    name: "Gifting",
    description: "Meaningful pieces for the people and occasions you cherish.",
    image: "/images/collections/gifting-v2.webp",
  },
  {
    slug: "car-dashboard",
    name: "Car Dashboard",
    description: "A little devotion, wherever the journey takes you.",
    image: "/images/collections/car-dashboard-v2.webp",
  },
  {
    slug: "hanuman",
    name: "Hanuman Ji",
    description:
      "A collection inspired by strength, devotion and unwavering faith.",
    image: "/images/editorial/hanuman-v2.webp",
  },
];
export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
export const getCollection = (slug: string) =>
  collections.find((c) => c.slug === slug);
