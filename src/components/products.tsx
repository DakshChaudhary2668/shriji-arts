import { ProductPhoto } from "./product-photo";
import Link from "next/link";
import type { Product } from "@/types/commerce";
import { formatMoney } from "@/lib/commerce";
import { WishlistButton, AddToCartButton } from "./commerce-controls";
export function ProductCard({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  return (
    <article
      className={`product-card ${compact ? "product-card--compact" : ""}`}
    >
      <div className="product-card-media product-photo">
        <Link
          href={`/products/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
        >
          <ProductPhoto
            product={product}
            sizes="(max-width: 700px) 46vw, (max-width: 1100px) 27vw, 23vw"
          />
        </Link>
        <WishlistButton product={product} />
      </div>
      <div className="product-card-info">
        <Link href={`/products/${product.slug}`}>
          <h3 title={product.name}>{product.shortName}</h3>
        </Link>
        <div className="product-card-bottom">
          <strong>{formatMoney(product.price)}</strong>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <>
      <h2 className="sr-only">Products</h2>
      <div className="product-grid">
        {items.map((p) => (
          <ProductCard product={p} key={p.id} />
        ))}
      </div>
    </>
  );
}
