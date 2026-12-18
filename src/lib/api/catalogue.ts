import type { Product } from "@/types/commerce";
import { products } from "@/data/catalogue";
import { filterProducts } from "@/lib/commerce";

export interface CatalogueService {
  query(
    params: URLSearchParams,
    collection?: string,
  ): Promise<{ items: Product[]; total: number }>;
  bySlug(slug: string): Promise<Product | undefined>;
}

// shortcut: verified local catalogue snapshot; replace this adapter with Express when available.
export const catalogueService: CatalogueService = {
  async query(params, collection) {
    const items = filterProducts(params, collection);
    return { items, total: items.length };
  },
  async bySlug(slug) {
    return products.find((product) => product.slug === slug);
  },
};
