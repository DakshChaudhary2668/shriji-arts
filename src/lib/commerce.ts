import { products } from "@/data/catalogue";
import type { CartLine, OrderLine } from "@/types/commerce";
export const formatMoney = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: paise % 100 ? 2 : 0,
  }).format(paise / 100);
export function resolveLines(lines: CartLine[]): OrderLine[] {
  return lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    if (
      !product ||
      !variant ||
      !product.available ||
      !Number.isSafeInteger(line.quantity) ||
      line.quantity < 1 ||
      line.quantity > 99
    )
      return [];
    return [
      {
        ...line,
        unitPrice: variant.price,
        name: product.shortName,
        image: variant.image || product.images[0],
        variant: variant.label,
      },
    ];
  });
}
export const subtotalOf = (lines: CartLine[]) =>
  resolveLines(lines).reduce(
    (sum, line) => sum + line.unitPrice * line.quantity,
    0,
  );
export function cataloguePage(value: string | undefined, pages: number) {
  const page = Number(value);
  return Number.isSafeInteger(page) ? Math.min(pages, Math.max(1, page)) : 1;
}
export function subcategoryHref(
  path: string,
  params: Record<string, string>,
  sub?: string,
) {
  const next = new URLSearchParams(params);
  next.delete("page");
  if (sub) next.set("sub", sub);
  else next.delete("sub");
  return next.size ? `${path}?${next}` : path;
}
export function filterProducts(params: URLSearchParams, category?: string) {
  const query = (params.get("q") || "").trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);
  const max = Number(params.get("max") || 5000) * 100;
  const material = params.get("material");
  const sub = params.get("sub");
  const size = params.get("size");
  const result = products.filter(
    (p) =>
      (!category || p.categories.includes(category)) &&
      terms.every((term) =>
        `${p.name} ${p.shortName} ${p.subcategory} ${p.sku || ""}`
          .toLowerCase()
          .includes(term),
      ) &&
      p.price <= (Number.isFinite(max) ? max : 500000) &&
      (!material ||
        (material === "unspecified"
          ? !p.material
          : p.material?.toLowerCase().includes(material.toLowerCase()))) &&
      (!sub || p.subcategory === sub || p.deities?.includes(sub)) &&
      (!size || (size === "unspecified" ? !p.size : p.size === size)) &&
      (params.get("available") !== "true" || p.available),
  );
  const sort = params.get("sort");
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}
