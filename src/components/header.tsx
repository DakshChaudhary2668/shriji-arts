"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  ChevronDown,
  Flower2,
  Truck,
  ShieldCheck,
  ArrowRight,
  Heart,
  Trash2,
} from "lucide-react";
import { useCommerce } from "@/stores/commerce";
import { useUi } from "@/stores/ui";
import { collections, products } from "@/data/catalogue";
import { formatMoney, resolveLines, subtotalOf } from "@/lib/commerce";
import { Dialog } from "./dialog";
export function Header() {
  const path = usePathname();
  const home = path === "/";
  const { drawer, open } = useUi();
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const cart = useCommerce((s) => s.cart);
  const hydrated = useCommerce((s) => s.hydrated);
  const remove = useCommerce((s) => s.remove);
  const lines = hydrated ? resolveLines(cart) : [];
  const count = lines.reduce((n, i) => n + i.quantity, 0);
  useEffect(() => {
    open(null);
    const frame = requestAnimationFrame(() => setMenu(null));
    return () => cancelAnimationFrame(frame);
  }, [path, open]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);
  useEffect(() => {
    if (!menu) return;
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menu]);
  return (
    <>
      <div className={`announcement ${home ? "announcement--light" : ""}`}>
        <div className="container">
          <span>
            <Flower2 size={18} aria-hidden="true" /> Art for your everyday
            rituals
          </span>
          <Link href="/shipping-policy">
            <Truck size={18} aria-hidden="true" /> Free shipping on orders over
            ₹499
          </Link>
          <span>
            <ShieldCheck size={18} aria-hidden="true" /> Thoughtful pieces.
            Meaningful spaces.
          </span>
        </div>
      </div>
      <header
        ref={headerRef}
        className={`site-header ${home ? "site-header--home" : ""} ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="container nav-shell">
          <button
            className="icon-button mobile-menu"
            aria-label="Open navigation"
            onClick={() => open("menu")}
          >
            <Menu size={25} />
          </button>
          <Link href="/" aria-label="Shriji Art home" className="brand">
            <Image
              src={
                home && !scrolled
                  ? "/images/brand/logo-light.png"
                  : "/images/brand/logo.png"
              }
              width={250}
              height={86}
              alt="Shriji Art"
              priority
            />
          </Link>
          <nav
            aria-label="Main navigation"
            className="desktop-nav"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMenu(null);
                headerRef.current
                  ?.querySelector<HTMLButtonElement>(
                    `[aria-controls="nav-${menu}"]`,
                  )
                  ?.focus();
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setMenu(null);
            }}
          >
            {["Shop", "Collections"].map((label) => (
              <div className="nav-dropdown" key={label}>
                <button
                  aria-expanded={menu === label}
                  aria-controls={`nav-${label}`}
                  onClick={() => setMenu(menu === label ? null : label)}
                >
                  {label}
                  <ChevronDown size={14} />
                </button>
                {menu === label && (
                  <div id={`nav-${label}`} className="mega-menu">
                    <p>
                      {label === "Shop"
                        ? "Find your next meaningful piece"
                        : "Explore by purpose"}
                    </p>
                    <Link onClick={() => setMenu(null)} href="/shop">
                      All products
                      <ArrowRight size={16} />
                    </Link>
                    {collections.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/collections/${c.slug}`}
                        onClick={() => setMenu(null)}
                      >
                        {c.name}
                        <ArrowRight size={16} />
                      </Link>
                    ))}
                    <Link href="/wishlist" onClick={() => setMenu(null)}>
                      Your wishlist
                      <Heart size={16} />
                    </Link>
                  </div>
                )}
              </div>
            ))}
            <Link href="/collections/gifting">Gifting</Link>
            <Link
              href="/about"
              aria-current={path === "/about" ? "page" : undefined}
            >
              About
            </Link>
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button"
              aria-label="Search products"
              onClick={() => open("search")}
            >
              <Search size={25} />
            </button>
            <Link
              className="icon-button account-icon"
              href="/account"
              aria-label="My account"
            >
              <UserRound size={25} />
            </Link>
            <button
              className="icon-button bag-button"
              aria-label={`Open shopping bag, ${count} items`}
              onClick={() => open("cart")}
            >
              <ShoppingBag size={25} />
              <span className="bag-count">{count}</span>
            </button>
          </div>
        </div>
      </header>
      <Dialog
        open={drawer === "menu"}
        onClose={() => open(null)}
        title="Explore Shriji Art"
      >
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[
            ["All products", "/shop"],
            ...collections.map((c) => [c.name, `/collections/${c.slug}`]),
            ["Our story", "/about"],
            ["Wishlist", "/wishlist"],
            ["My account", "/account"],
            ["Contact us", "/contact"],
          ].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => open(null)}>
              {label}
              <ArrowRight size={18} />
            </Link>
          ))}
        </nav>
      </Dialog>
      <Dialog
        open={drawer === "search"}
        onClose={() => open(null)}
        title="Find something meaningful"
      >
        <form
          action="/search"
          className="search-form"
          onSubmit={() => open(null)}
        >
          <label htmlFor="drawer-search">Search the collection</label>
          <div className="input-action">
            <input
              autoFocus
              id="drawer-search"
              name="q"
              placeholder="Try Krishna, Hanuman, home décor…"
              type="search"
              required
            />
            <button className="icon-button" aria-label="Submit search">
              <Search size={22} />
            </button>
          </div>
        </form>
        <p className="muted">A few favourites to begin with</p>
        <div className="search-suggestions">
          {products.slice(0, 4).map((p) => (
            <Link
              href={`/products/${p.slug}`}
              key={p.id}
              onClick={() => open(null)}
            >
              <Image
                src={p.images[0]}
                alt={p.shortName}
                width={72}
                height={80}
              />
              <span>
                {p.shortName}
                <small>{formatMoney(p.price)}</small>
              </span>
              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </Dialog>
      <Dialog
        open={drawer === "cart"}
        onClose={() => open(null)}
        title={`Your bag (${count})`}
      >
        {!lines.length ? (
          <div className="empty-state">
            <ShoppingBag size={40} aria-hidden="true" />
            <h3>A little room for something special.</h3>
            <p>Your bag is empty. Discover a piece that feels like home.</p>
            <Link href="/shop" className="button" onClick={() => open(null)}>
              Explore collections
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <>
            <div className="mini-cart">
              {lines.map((i) => (
                <div key={`${i.productId}-${i.variantId}`}>
                  <Image src={i.image} width={92} height={100} alt={i.name} />
                  <div>
                    <h3>{i.name}</h3>
                    <p>
                      {i.variant} / Qty {i.quantity}
                    </p>
                    <strong>{formatMoney(i.unitPrice * i.quantity)}</strong>
                  </div>
                  <button
                    className="icon-button"
                    onClick={() => remove(i.productId, i.variantId)}
                    aria-label={`Remove ${i.name}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <div className="drawer-total">
              <span>Subtotal</span>
              <strong>{formatMoney(subtotalOf(cart))}</strong>
            </div>
            <p className="muted">
              Shipping is confirmed at checkout. This storefront uses a demo
              checkout.
            </p>
            <Link
              href="/cart"
              className="button full-width"
              onClick={() => open(null)}
            >
              View your bag
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/checkout"
              className="button button--secondary full-width"
              onClick={() => open(null)}
            >
              Continue to checkout
              <ArrowRight size={18} />
            </Link>
          </>
        )}
      </Dialog>
    </>
  );
}
