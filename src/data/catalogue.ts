import data from "./catalogue.json";
import type { Product } from "@/types/commerce";
export const products: Product[] = data;
// Product IDs observed in the live homepage's Best Sellers section on 26 Dec 2026.
export const bestsellerIds = [
  "3871",
  "3856",
  "3817",
  "3796",
  "3680",
  "3679",
  "3617",
  "3409",
];
const collectionPhoto = (id: string) =>
  products.find((p) => p.id === id)!.images[0];
export const collections = [
  {
    slug: "spiritual",
    name: "Spiritual",
    description:
      "Sacred idols and sculptures for moments of peace and devotion.",
    image: collectionPhoto("3112"),
    imageAlt: "Original white marble-dust Lakshmi Mata idol from Shriji Art",
    productPhoto: true,
    productId: "3112",
  },
  {
    slug: "home-decor",
    name: "Home Décor",
    description: "Thoughtful accents that make an everyday space your own.",
    image: collectionPhoto("3678"),
    imageAlt: "Original Seven Running Horses figurine from Shriji Art",
    productPhoto: true,
    productId: "3678",
  },
  {
    slug: "gifting",
    name: "Gifting",
    description: "Meaningful pieces for the people and occasions you cherish.",
    image: "/images/collections/gifting-v2.webp",
    imageAlt: "A wrapped gift in warm light",
    productPhoto: false,
  },
  {
    slug: "car-dashboard",
    name: "Car Dashboard",
    description: "A little devotion, wherever the journey takes you.",
    image: collectionPhoto("3713"),
    imageAlt:
      "Original Ashirwad Orange Hanuman Ji dashboard idol from Shriji Art",
    productPhoto: true,
    productId: "3713",
  },
  {
    slug: "hanuman",
    name: "Hanuman Ji",
    description:
      "A collection inspired by strength, devotion and unwavering faith.",
    image: "/images/editorial/hanuman-v2.webp",
    imageAlt: "Hanuman collection artwork",
    productPhoto: false,
  },
];
export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
export const getCollection = (slug: string) =>
  collections.find((c) => c.slug === slug);
