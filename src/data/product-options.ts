import { products } from "./catalogue";
import type { Product } from "@/types/commerce";

// These are separate, verified shop listings, not invented WooCommerce variations.
const groups = [
  {
    label: "Pack size",
    options: [
      ["3817", "Single piece"],
      ["3823", "Set of two"],
    ],
  },
  {
    label: "Pack size",
    options: [
      ["3356", "Single piece"],
      ["3349", "Set of two"],
    ],
  },
  {
    label: "Colour",
    options: [
      ["3632", "Yellow"],
      ["3626", "Red"],
    ],
  },
  {
    label: "Finish",
    options: [
      ["3401", "Multicolour"],
      ["3393", "Gold"],
    ],
  },
  {
    label: "Ganesh designs",
    options: [
      ["3984", "White & gold · 18 cm"],
      ["3047", "Multicolour Ganesh"],
      ["3055", "Golden Ganesh"],
      ["3279", "Laddu Ganesh"],
    ],
  },
  {
    label: "Lakshmi designs",
    options: [
      ["3112", "Marble dust Lakshmi"],
      ["3104", "Multicolour Lakshmi"],
      ["3421", "Standing Lakshmi"],
    ],
  },
  {
    label: "Lakshmi & Ganesh designs",
    options: [
      ["3617", "Lakshmi & Ganesh"],
      ["3932", "Antique gold"],
      ["3645", "Golden finish"],
    ],
  },
];

export function productChoices(id: string) {
  const group = groups.find((group) =>
    group.options.some(([productId]) => productId === id),
  );
  if (!group) return undefined;
  return {
    label: group.label,
    options: group.options.flatMap(([productId, label]) => {
      const product = products.find((item) => item.id === productId);
      return product ? [{ product, label }] : [];
    }),
  };
}

export function relatedProducts(product: Product, limit = 6) {
  const excluded = new Set([
    product.id,
    ...(productChoices(product.id)?.options.map(({ product }) => product.id) ||
      []),
  ]);
  const score = (candidate: Product) =>
    (candidate.deities?.some((deity) => product.deities?.includes(deity))
      ? 2
      : 0) +
    (candidate.categories.some((category) =>
      product.categories.includes(category),
    )
      ? 1
      : 0);
  return products
    .filter((candidate) => !excluded.has(candidate.id) && score(candidate) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
