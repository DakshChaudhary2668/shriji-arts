"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  Maximize2,
  Truck,
  Headphones,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import type { Product, Variant } from "@/types/commerce";
import { formatMoney } from "@/lib/commerce";
import { useCommerce } from "@/stores/commerce";
import { track } from "@/lib/analytics";
import { Dialog } from "./dialog";
import {
  QuantitySelector,
  AddToCartButton,
  WishlistButton,
} from "./commerce-controls";
export function ProductDetails({
  product,
  recommendations,
}: {
  product: Product;
  recommendations: ReactNode;
}) {
  const [variantId, setVariant] = useState(product.variants[0].id);
  const variant = product.variants.find((v) => v.id === variantId)!;
  return (
    <div className="product-layout">
      <div className="product-visual-column">
        <ProductGallery
          key={variantId}
          product={product}
          initialImage={variant.image}
        />
        <ProductTabs product={product} variant={variant} />
      </div>
      <div className="product-purchase-column">
        <section className="product-information">
          <h1>{product.shortName}</h1>
          <ProductPurchase
            product={product}
            variant={variant}
            onVariantChange={setVariant}
          />
        </section>
        <section className="inline-related">{recommendations}</section>
      </div>
    </div>
  );
}
export function ProductGallery({
  product,
  initialImage,
}: {
  product: Product;
  initialImage?: string;
}) {
  const [selected, setSelected] = useState(
    Math.max(0, product.images.indexOf(initialImage || product.images[0])),
  );
  const [zoom, setZoom] = useState(false);
  const start = useRef(0);
  function step(n: number) {
    setSelected((i) => (i + n + product.images.length) % product.images.length);
  }
  return (
    <div className="product-gallery">
      <div className="gallery-thumbs" aria-label="Product images">
        {product.images.map((src, i) => (
          <button
            className={selected === i ? "selected" : ""}
            key={src}
            aria-label={`View ${product.shortName}, image ${i + 1}`}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <Image
              src={src}
              alt={`${product.shortName}, angle ${i + 1}`}
              width={100}
              height={110}
            />
          </button>
        ))}
      </div>
      <div
        className="gallery-main"
        onTouchStart={(e) => {
          start.current = e.changedTouches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - start.current;
          if (Math.abs(delta) > 45) step(delta < 0 ? 1 : -1);
        }}
      >
        <Image
          key={product.images[selected]}
          src={product.images[selected]}
          fill
          alt={`${product.name}, view ${selected + 1}`}
          sizes="(max-width: 800px) 100vw, 50vw"
          priority
        />
        <button
          className="icon-button gallery-zoom"
          aria-label="Open fullscreen product image"
          onClick={() => setZoom(true)}
        >
          <Maximize2 size={21} />
        </button>
        <div className="gallery-pagination">
          <button
            className="icon-button"
            aria-label="Previous image"
            onClick={() => step(-1)}
          >
            <ArrowLeft size={18} />
          </button>
          <span aria-live="polite">
            {selected + 1} / {product.images.length}
          </span>
          <button
            className="icon-button"
            aria-label="Next image"
            onClick={() => step(1)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <Dialog
        open={zoom}
        onClose={() => setZoom(false)}
        title={product.shortName}
        wide
      >
        <div className="fullscreen-image">
          <Image
            src={product.images[selected]}
            alt={product.name}
            fill
            sizes="90vw"
          />
        </div>
        <div className="row-center">
          <button className="button button--secondary" onClick={() => step(-1)}>
            <ArrowLeft size={18} />
            Previous
          </button>
          <button className="button button--secondary" onClick={() => step(1)}>
            Next
            <ArrowRight size={18} />
          </button>
        </div>
      </Dialog>
    </div>
  );
}
export function ProductPurchase({
  product,
  variant,
  onVariantChange,
}: {
  product: Product;
  variant: Variant;
  onVariantChange: (id: string) => void;
}) {
  const [quantity, setQuantity] = useState(1);
  const variantId = variant.id;
  const [delivery, setDelivery] = useState("");
  const add = useCommerce((s) => s.add);
  const router = useRouter();
  function buy() {
    add(product.id, variantId, quantity);
    track("AddToCart", [
      { id: product.id, quantity, unitPrice: variant.price },
    ]);
    router.push("/checkout");
  }
  return (
    <>
      <div className="purchase-price">
        <strong>{formatMoney(variant.price)}</strong>
        <WishlistButton product={product} />
      </div>
      <p className="purchase-description">
        {product.description.split(/(?<=[.!?])\s/)[0]}
      </p>
      <fieldset className="variant-selector photo-variants">
        <legend>{product.optionLabel || "Product option"}</legend>
        {product.variants.map((v) => (
          <label key={v.id}>
            <input
              type="radio"
              name="variant"
              value={v.id}
              checked={variantId === v.id}
              onChange={() => onVariantChange(v.id)}
            />
            <span>
              <Image
                src={v.image || product.images[0]}
                alt=""
                width={60}
                height={60}
              />
              {v.label}
            </span>
          </label>
        ))}
      </fieldset>
      {product.variants.length === 1 && (
        <p className="option-note">
          The pictured {product.optionLabel === "Pack" ? "pack" : "design"} is
          the only listed option.{" "}
          <Link href="/bulk-orders" className="text-link">
            Ask about another configuration
          </Link>
          .
        </p>
      )}
      <div className="purchase-quantity">
        <label>Quantity</label>
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
      </div>
      <div className="purchase-actions">
        <AddToCartButton
          product={product}
          quantity={quantity}
          variantId={variantId}
          showBag
        />
        <button
          className="button button--secondary"
          onClick={buy}
          disabled={!product.available}
        >
          Buy Now
        </button>
      </div>
      <nav className="purchase-assurance" aria-label="Shopping information">
        <Link href="/shipping-policy">
          <Truck size={25} aria-hidden="true" />
          <span>Confirm delivery</span>
        </Link>
        <Link href="/returns-policy">
          <RotateCcw size={25} aria-hidden="true" />
          <span>Returns information</span>
        </Link>
        <Link href="/contact">
          <Headphones size={25} aria-hidden="true" />
          <span>Product assistance</span>
        </Link>
      </nav>
      <form
        className="pincode-form"
        onSubmit={(e) => {
          e.preventDefault();
          const pin = String(new FormData(e.currentTarget).get("pincode"));
          setDelivery(
            /^[1-9]\d{5}$/.test(pin)
              ? "Pincode format verified. Delivery availability and dates will be confirmed by our shipping partner."
              : "Please enter a valid 6-digit Indian pincode.",
          );
        }}
      >
        <label htmlFor="pincode">Check delivery to your pincode</label>
        <div className="input-action">
          <input
            id="pincode"
            name="pincode"
            inputMode="numeric"
            maxLength={6}
            pattern="[1-9][0-9]{5}"
            placeholder="Enter 6-digit pincode"
            required
          />
          <button className="button button--secondary" type="submit">
            Check
          </button>
        </div>
        <p className="form-status" role="status">
          {delivery}
        </p>
      </form>
      <p className="muted">
        Price verified from the Shriji Art catalogue. Shipping and returns terms
        are pending confirmation.{" "}
        <Link href="/contact" className="text-link">
          Ask us about this piece
        </Link>
        .
      </p>
      <div className="mobile-purchase">
        <strong>{formatMoney(variant.price)}</strong>
        <AddToCartButton
          product={product}
          quantity={quantity}
          variantId={variantId}
          showBag
        />
      </div>
    </>
  );
}
export function ProductTabs({
  product,
  variant,
}: {
  product: Product;
  variant: Variant;
}) {
  const tabs = [
    "Product Details",
    "Specifications",
    "Care Instructions",
    "Shipping & Returns",
  ];
  const [active, setActive] = useState(0);
  return (
    <section className="product-tabs">
      <div role="tablist" aria-label="Product information">
        {tabs.map((tab, i) => (
          <button
            id={`product-tab-${i}`}
            role="tab"
            aria-selected={active === i}
            aria-controls={`product-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            key={tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const next =
                  (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) %
                  tabs.length;
                setActive(next);
                document.getElementById(`product-tab-${next}`)?.focus();
              }
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          id={`product-panel-${i}`}
          key={tab}
          role="tabpanel"
          aria-labelledby={`product-tab-${i}`}
          hidden={active !== i}
          tabIndex={0}
        >
          {i === 0 ? (
            <p>{product.description}</p>
          ) : i === 1 ? (
            <dl>
              <div>
                <dt>{product.optionLabel || "Product option"}</dt>
                <dd>{variant.label}</dd>
              </div>
              <div>
                <dt>Material</dt>
                <dd>{product.material || "Please contact us to confirm"}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd>{product.size || "Please contact us to confirm"}</dd>
              </div>
              <div>
                <dt>Product reference</dt>
                <dd>SA-{product.id}</dd>
              </div>
            </dl>
          ) : i === 2 ? (
            <p>
              Product-specific care guidance is awaiting confirmation.{" "}
              <Link className="text-link" href="/contact">
                Contact Shriji Art
              </Link>{" "}
              before using cleaners, water or polishing products on your piece.
            </p>
          ) : (
            <p>
              Delivery estimates and approved return terms will be provided
              before live checkout launches. Read our{" "}
              <Link className="text-link" href="/shipping-policy">
                shipping information
              </Link>{" "}
              and{" "}
              <Link className="text-link" href="/returns-policy">
                returns information
              </Link>
              , or contact the team.
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
