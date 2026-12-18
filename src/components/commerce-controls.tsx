"use client";
import { useEffect, useState } from "react";
import { Heart, ShoppingBag, Check, Minus, Plus } from "lucide-react";
import { useCommerce } from "@/stores/commerce";
import { useUi } from "@/stores/ui";
import { track } from "@/lib/analytics";
import type { Product } from "@/types/commerce";
export function WishlistButton({ product }: { product: Product }) {
  const selected = useCommerce(
    (s) => s.hydrated && s.wishlist.includes(product.id),
  );
  const toggle = useCommerce((s) => s.toggleWish);
  return (
    <button
      className={`icon-button wishlist-button ${selected ? "is-saved" : ""}`}
      aria-label={`${selected ? "Remove" : "Save"} ${product.shortName} ${selected ? "from" : "to"} wishlist`}
      aria-pressed={selected}
      onClick={() => {
        toggle(product.id);
        if (!selected)
          track("AddToWishlist", [
            { id: product.id, quantity: 1, unitPrice: product.price },
          ]);
      }}
    >
      <Heart size={22} fill={selected ? "currentColor" : "none"} />
    </button>
  );
}
export function AddToCartButton({
  product,
  variantId = "standard",
  quantity = 1,
  compact = false,
  showBag = false,
}: {
  product: Product;
  variantId?: string;
  quantity?: number;
  compact?: boolean;
  showBag?: boolean;
}) {
  const add = useCommerce((s) => s.add);
  const open = useUi((s) => s.open);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (added) {
      const t = setTimeout(() => setAdded(false), 1800);
      return () => clearTimeout(t);
    }
  }, [added]);
  return (
    <button
      className={`button add-to-cart ${compact ? "add-to-cart--compact" : ""}`}
      aria-label={
        added
          ? `${product.shortName} added to bag`
          : `Add ${product.shortName} to cart`
      }
      disabled={!product.available}
      onClick={() => {
        add(product.id, variantId, quantity);
        setAdded(true);
        track("AddToCart", [
          {
            id: product.id,
            quantity,
            unitPrice:
              product.variants.find((v) => v.id === variantId)?.price ||
              product.price,
          },
        ]);
        if (showBag) open("cart");
      }}
    >
      {added ? <Check size={18} /> : <ShoppingBag size={18} />}
      <span>{added ? "Added" : compact ? "Add" : "Add to Cart"}</span>
    </button>
  );
}
export function QuantitySelector({
  quantity,
  onChange,
}: {
  quantity: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="quantity-selector">
      <button
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        type="button"
      >
        <Minus size={16} />
      </button>
      <output
        key={quantity}
        className="quantity-value"
        aria-live="polite"
        aria-label="Quantity"
      >
        {quantity}
      </output>
      <button
        aria-label="Increase quantity"
        disabled={quantity >= 99}
        onClick={() => onChange(quantity + 1)}
        type="button"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
export function ProductViewEvent({ product }: { product: Product }) {
  useEffect(() => {
    track("ViewContent", [
      { id: product.id, quantity: 1, unitPrice: product.price },
    ]);
  }, [product]);
  return null;
}
