"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ShieldCheck, Tag, Trash2 } from "lucide-react";
import { useCommerce } from "@/stores/commerce";
import { products } from "@/data/catalogue";
import { formatMoney, resolveLines, subtotalOf } from "@/lib/commerce";
import { track } from "@/lib/analytics";
import { QuantitySelector } from "./commerce-controls";
import { EmptyState } from "./ui";
import type { CartLine } from "@/types/commerce";
import { commerceDemoEnabled } from "@/config/store";
export function Coupon() {
  const [message, setMessage] = useState("");
  return (
    <details className="coupon-disclosure">
      <summary>
        <Tag size={20} />
        <span>Have a coupon code?</span>
        <span className="coupon-apply">
          Apply <ArrowRight size={18} />
        </span>
      </summary>
      <form
        className="coupon"
        onSubmit={(e) => {
          e.preventDefault();
          setMessage(
            "We can’t validate coupon codes here yet. Contact us before placing your order.",
          );
        }}
      >
        <label className="visually-hidden" htmlFor="coupon">
          Coupon code
        </label>
        <div className="input-action">
          <input
            name="coupon"
            id="coupon"
            placeholder="Enter code"
            required
            maxLength={32}
          />
          <button className="button button--secondary">
            Apply
            <ArrowRight size={16} />
          </button>
        </div>
        <p className="form-status" role="status">
          {message}
        </p>
      </form>
    </details>
  );
}
export function OrderSummary({
  cart,
  children,
  showItems = false,
}: {
  cart: CartLine[];
  children?: React.ReactNode;
  showItems?: boolean;
}) {
  const items = resolveLines(cart);
  const subtotal = subtotalOf(cart);
  return (
    <aside className="order-summary panel">
      <h2>Order Summary</h2>
      {showItems && (
        <div className="summary-products">
          {items.map((i) => (
            <div key={`${i.productId}-${i.variantId}`}>
              <Image src={i.image} alt={i.name} width={70} height={80} />
              <div>
                <strong>{i.name}</strong>
                <small>
                  {i.variant}
                  <br />
                  Qty: {i.quantity}
                </small>
              </div>
              <strong>{formatMoney(i.unitPrice * i.quantity)}</strong>
            </div>
          ))}
        </div>
      )}
      {showItems && commerceDemoEnabled && <Coupon />}
      <dl className="money-lines">
        <div>
          <dt>Subtotal ({items.reduce((n, i) => n + i.quantity, 0)} items)</dt>
          <dd>{formatMoney(subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>Free Delivery</dd>
        </div>
        <div className="grand-total">
          <dt>Product total</dt>
          <dd>{formatMoney(subtotal)}</dd>
        </div>
      </dl>
      {children}
      <p className="summary-note">
        <ShieldCheck size={28} />
        <span>
          Your bag is saved on this device
          <small>
            {commerceDemoEnabled
              ? "No payment is collected in this demo."
              : "Contact us or visit our existing store to place your order."}
          </small>
        </span>
      </p>
    </aside>
  );
}
export function CartPage() {
  const cart = useCommerce((s) => s.cart);
  const hydrated = useCommerce((s) => s.hydrated);
  const update = useCommerce((s) => s.update);
  const remove = useCommerce((s) => s.remove);
  const lines = resolveLines(cart);
  if (!hydrated)
    return <div className="skeleton-loader" aria-label="Loading your bag" />;
  if (!lines.length)
    return (
      <EmptyState
        title="Your bag is waiting."
        description="Bring home something meaningful. Explore our collection of idols, gifts and home décor."
      />
    );
  return (
    <>
      <p className="cart-count">
        {lines.reduce((n, i) => n + i.quantity, 0)} items in your cart
      </p>
      <div className="cart-layout">
        <div>
          <div className="cart-items panel">
            {lines.map((i) => {
              const p = products.find((p) => p.id === i.productId)!;
              return (
                <article
                  className="cart-item"
                  key={`${i.productId}-${i.variantId}`}
                >
                  <Link href={`/products/${p.slug}`}>
                    <Image
                      src={i.image}
                      alt={i.name}
                      width={160}
                      height={170}
                    />
                  </Link>
                  <div>
                    <Link href={`/products/${p.slug}`}>
                      <h2>{i.name}</h2>
                    </Link>
                    <p>{i.variant}</p>
                    <strong>{formatMoney(i.unitPrice)}</strong>
                  </div>
                  <QuantitySelector
                    quantity={i.quantity}
                    onChange={(n) => update(i.productId, i.variantId, n)}
                  />
                  <strong className="cart-line-total">
                    {formatMoney(i.unitPrice * i.quantity)}
                  </strong>
                  <button
                    className="icon-button"
                    aria-label={`Remove ${i.name}`}
                    onClick={() => remove(i.productId, i.variantId)}
                  >
                    <Trash2 size={21} />
                  </button>
                </article>
              );
            })}
          </div>
          {commerceDemoEnabled && <Coupon />}
          <Link href="/shop" className="continue-shopping">
            <ArrowLeft size={19} />
            Continue Shopping
          </Link>
        </div>
        <OrderSummary cart={cart}>
          <Link
            href="/checkout"
            className="button full-width"
            onClick={() =>
              track(
                "InitiateCheckout",
                lines.map((i) => ({
                  id: i.productId,
                  quantity: i.quantity,
                  unitPrice: i.unitPrice,
                })),
              )
            }
          >
            {commerceDemoEnabled ? "Proceed to Checkout" : "Arrange your order"}
            <ArrowRight size={18} />
          </Link>
        </OrderSummary>
      </div>
    </>
  );
}
