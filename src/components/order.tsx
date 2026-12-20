"use client";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Check, Package, Truck, MapPin, Mail, Headphones } from "lucide-react";
import { useCommerce } from "@/stores/commerce";
import { formatMoney } from "@/lib/commerce";
import { EmptyState, ButtonLink } from "./ui";
import { EditorialMotion } from "./editorial-motion";
import type { DemoOrder } from "@/types/commerce";
export function OrderTimeline() {
  return (
    <ol className="order-timeline">
      {[
        [Check, "Demo placed", "Saved on this device"],
        [Package, "Processing", "Preview only"],
        [Truck, "Shipped", "No shipment created"],
        [MapPin, "Delivered", "Timeline not confirmed"],
      ].map(([Icon, title, detail], i) => {
        const Glyph = Icon as typeof Check;
        return (
          <li className={i === 0 ? "active" : ""} key={title as string}>
            <span>
              <Glyph size={21} />
            </span>
            <strong>{title as string}</strong>
            <small>{detail as string}</small>
          </li>
        );
      })}
    </ol>
  );
}
export function OrderReceipt({ order }: { order: DemoOrder }) {
  return (
    <aside className="panel order-receipt">
      <h2>Order Summary</h2>
      <div className="summary-products">
        {order.items.map((i) => (
          <div key={`${i.productId}-${i.variantId}`}>
            <Image src={i.image} alt={i.name} width={78} height={88} />
            <div>
              <strong>{i.name}</strong>
              <small>
                {i.variant}
                <br />
                Qty: {i.quantity}
              </small>
            </div>
            <strong>{formatMoney(i.quantity * i.unitPrice)}</strong>
          </div>
        ))}
      </div>
      <dl className="money-lines">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatMoney(order.subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>Not charged (demo)</dd>
        </div>
        <div className="grand-total">
          <dt>Demo total</dt>
          <dd>{formatMoney(order.total)}</dd>
        </div>
      </dl>
      <p className="muted">No payment was taken.</p>
    </aside>
  );
}
export function OrderConfirmation() {
  const params = useSearchParams();
  const order = useCommerce((s) =>
    s.orders.find((o) => o.id === params.get("reference")),
  );
  const hydrated = useCommerce((s) => s.hydrated);
  if (!hydrated) return <div className="skeleton-loader" />;
  if (!order)
    return (
      <EmptyState
        title="No demo order to show."
        description="Complete the preview checkout to see your order confirmation. No real order has been placed."
      />
    );
  return (
    <>
      <div className="confirmation-layout container">
        <div className="confirmation-image">
          <Image
            src="/images/editorial/confirmation-krishna-v2.webp"
            fill
            sizes="30vw"
            alt="Krishna sculpture in golden light"
          />
        </div>
        <section className="confirmation-copy">
          <div className="success-check">
            <Check size={35} />
          </div>
          <p className="demo-label">Demo order confirmation</p>
          <h1>
            Thank You for <em>Your Order!</em>
          </h1>
          <p>
            Your preview order is saved on this device.
            <br />
            No real payment or shipment has been created.
          </p>
          <div className="order-reference">
            <strong>{order.id}</strong>
            <time dateTime={order.createdAt}>
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </div>
          <OrderTimeline />
          <div className="row-center">
            <ButtonLink href={`/track-order?reference=${order.id}`}>
              Track Demo Order
            </ButtonLink>
            <ButtonLink href="/shop" secondary>
              Continue Shopping
            </ButtonLink>
          </div>
        </section>
        <OrderReceipt order={order} />
      </div>
      <div className="container whats-next">
        <h2>
          What’s <em>Next?</em>
        </h2>
        <div>
          <Mail size={30} />
          <p>
            <strong>Order updates</strong>
            <span>
              Live email and SMS notifications will be connected at launch.
            </span>
          </p>
        </div>
        <div>
          <Package size={30} />
          <p>
            <strong>Shipping details</strong>
            <span>
              Confirmed delivery timelines will appear on real orders.
            </span>
          </p>
        </div>
        <div>
          <Headphones size={30} />
          <p>
            <strong>Need help?</strong>
            <a href="mailto:shrijiart108@gmail.com">shrijiart108@gmail.com</a>
          </p>
        </div>
      </div>
      <EditorialMotion />
    </>
  );
}
