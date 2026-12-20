"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  UserRound,
  LogOut,
  ArrowRight,
  Plus,
  Trash2,
  Pencil,
} from "lucide-react";
import { useCommerce } from "@/stores/commerce";
import { products } from "@/data/catalogue";
import { formatMoney } from "@/lib/commerce";
import { shippingSchema } from "@/lib/validation";
import { ProductCard, ProductGrid } from "./products";
import { ButtonLink, EmptyState } from "./ui";
import { OrderReceipt, OrderTimeline } from "./order";
import type { Address } from "@/types/commerce";
const nav = [
  { label: "Dashboard", path: "/account", icon: LayoutDashboard },
  { label: "My Orders", path: "/account/orders", icon: Package },
  { label: "My Wishlist", path: "/wishlist", icon: Heart },
  { label: "Addresses", path: "/account/addresses", icon: MapPin },
  { label: "Account Details", path: "/account/profile", icon: UserRound },
];
export function AccountSidebar() {
  const pathname = usePathname();
  const profile = useCommerce((s) => s.profile);
  const hydrated = useCommerce((s) => s.hydrated);
  const logout = useCommerce((s) => s.logout);
  const router = useRouter();
  return (
    <aside className="account-sidebar panel">
      <div className="account-identity">
        <span>
          <UserRound size={25} />
        </span>
        <div>
          <strong>
            {hydrated && profile.name ? profile.name : "Your account"}
          </strong>
          <small>
            {hydrated && profile.email ? profile.email : "Local demo workspace"}
          </small>
        </div>
        <Link
          className="icon-button"
          href="/account/profile"
          aria-label="Edit profile"
        >
          <Pencil size={17} />
        </Link>
      </div>
      <nav aria-label="Account navigation">
        {nav.map((n) => (
          <Link
            key={n.path}
            href={n.path}
            className={pathname === n.path ? "selected" : ""}
            aria-current={
              pathname === n.path ||
              (n.path === "/account/orders" &&
                pathname.startsWith("/account/orders/"))
                ? "page"
                : undefined
            }
          >
            <n.icon size={22} />
            {n.label}
          </Link>
        ))}
        <Link href="/forgot-password">
          <ShieldIcon />
          Change Password
        </Link>
        <button
          onClick={() => {
            logout();
            router.push("/login");
          }}
        >
          <LogOut size={22} />
          Log Out
        </button>
      </nav>
    </aside>
  );
}
function ShieldIcon() {
  return <UserRound size={22} aria-hidden="true" />;
}
export function RecentOrders({ all = false }: { all?: boolean }) {
  const orders = useCommerce((s) => s.orders);
  const hydrated = useCommerce((s) => s.hydrated);
  if (!hydrated) return <p>Loading your demo orders…</p>;
  return orders.length ? (
    <div className="recent-orders">
      {orders.slice(0, all ? 20 : 2).map((o) => {
        const quantity = o.items.reduce((sum, item) => sum + item.quantity, 0);
        return (
          <div key={o.id}>
            <Image
              src={o.items[0].image}
              alt={o.items[0].name}
              width={70}
              height={75}
            />
            <div>
              <strong>{o.id}</strong>
              <small>
                {new Date(o.createdAt).toLocaleDateString("en-IN")}
                <br />
                {quantity} {quantity === 1 ? "piece" : "pieces"} /{" "}
                {formatMoney(o.total)}
              </small>
            </div>
            <span className="order-status">Demo placed</span>
            <Link
              className="button button--secondary"
              href={`/account/orders/${o.id}`}
            >
              View Details
            </Link>
          </div>
        );
      })}
    </div>
  ) : (
    <div className="account-empty">
      <Package size={34} aria-hidden="true" />
      <h3>Your story starts here.</h3>
      <p>No demo orders saved on this device yet.</p>
      <Link className="text-link" href="/shop">
        Find your first piece
      </Link>
    </div>
  );
}
export function AccountDashboard() {
  const { orders, wishlist, addresses, profile, hydrated } = useCommerce();
  const saved = products.filter((p) => wishlist.includes(p.id));
  return (
    <>
      <header className="account-greeting">
        <h2>
          Hello
          {hydrated && profile.name ? `, ${profile.name.split(" ")[0]}` : ""}.
        </h2>
        <p>Your orders, saved addresses and favourite pieces.</p>
      </header>
      <div className="account-stats">
        {[
          [Package, hydrated ? orders.length : 0, "Demo Orders"],
          [Heart, hydrated ? wishlist.length : 0, "Wishlist Items"],
          [MapPin, hydrated ? addresses.length : 0, "Saved Addresses"],
        ].map(([Icon, value, label]) => {
          const Glyph = Icon as typeof Package;
          return (
            <div className="panel" key={label as string}>
              <Glyph size={30} />
              <p>
                <strong>{value as number}</strong>
                <span>{label as string}</span>
              </p>
            </div>
          );
        })}
      </div>
      <div className="dashboard-panels">
        <section className="panel">
          <div className="panel-heading">
            <h2>Recent Orders</h2>
            <Link href="/account/orders">
              View all
              <ArrowRight size={16} />
            </Link>
          </div>
          <RecentOrders />
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2>My Wishlist</h2>
            <Link href="/wishlist">
              View all
              <ArrowRight size={16} />
            </Link>
          </div>
          {hydrated && saved.length ? (
            <div className="wishlist-preview">
              {saved.slice(0, 2).map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          ) : (
            <div className="account-empty">
              <Heart size={32} aria-hidden="true" />
              <p>Keep your favourite pieces close.</p>
              <Link className="text-link" href="/shop">
                Explore the collection
              </Link>
            </div>
          )}
        </section>
      </div>
      <div className="account-shortcuts">
        <section className="account-promo">
          <Image
            src="/images/hero/ganesh-v2.webp"
            alt="Ganesh sculpture in warm light"
            fill
            sizes="45vw"
          />
          <div>
            <h2>
              Discover <em>Your Next Piece</em>
            </h2>
            <p>Idols, gifts and accents for everyday spaces.</p>
            <ButtonLink href="/shop" className="button--ivory">
              Shop Now
            </ButtonLink>
          </div>
        </section>
        <div>
          <Link href="/account/profile" className="panel">
            <UserRound size={28} />
            <span>
              <h3>Account Details</h3>
              <p>Update your personal information.</p>
            </span>
            <ArrowRight size={20} />
          </Link>
          <Link href="/account/addresses" className="panel">
            <MapPin size={28} />
            <span>
              <h3>Saved Addresses</h3>
              <p>Manage your delivery addresses.</p>
            </span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </>
  );
}
export function ProfileForm() {
  const { profile, saveProfile, hydrated } = useCommerce();
  const [message, setMessage] = useState("");
  if (!hydrated)
    return <div className="skeleton-loader" aria-label="Loading profile" />;
  return (
    <section className="panel profile-panel">
      <h2>Account Details</h2>
      <p className="muted">
        Saved locally on this device. This does not create an authenticated
        account.
      </p>
      <form
        className="form-stack"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const name = String(f.get("name")).trim();
          const email = String(f.get("email")).trim();
          if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setMessage("Enter your name and a valid email address.");
            return;
          }
          saveProfile({ name, email });
          setMessage("Demo profile saved on this device.");
        }}
      >
        <label>
          Full Name
          <input
            name="name"
            defaultValue={profile.name}
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
          />
        </label>
        <label>
          Email Address
          <input
            name="email"
            type="email"
            defaultValue={profile.email}
            autoComplete="email"
            required
            maxLength={200}
          />
        </label>
        <button className="button" type="submit">
          Save Details
          <ArrowRight size={18} />
        </button>
        <p role="status" className="form-status">
          {message}
        </p>
      </form>
      <Link href="/forgot-password" className="text-link">
        Change password
      </Link>
    </section>
  );
}
export function Addresses() {
  const { addresses, saveAddress, removeAddress, hydrated } = useCommerce();
  const [editing, setEditing] = useState<Address | null | undefined>(undefined);
  const [error, setError] = useState("");
  if (!hydrated)
    return <div className="skeleton-loader" aria-label="Loading addresses" />;
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Saved Addresses</h2>
        <button
          className="button button--secondary"
          onClick={() => {
            setEditing(null);
            setError("");
          }}
        >
          <Plus size={18} />
          Add Address
        </button>
      </div>
      <p className="muted">
        Demo addresses are stored only on this device. Avoid entering sensitive
        information.
      </p>
      {editing !== undefined && (
        <form
          key={editing?.id || "new"}
          className="address-form form-grid"
          onSubmit={(e) => {
            e.preventDefault();
            const result = shippingSchema
              .omit({ email: true })
              .safeParse(Object.fromEntries(new FormData(e.currentTarget)));
            if (!result.success) {
              setError(result.error.issues[0].message);
              return;
            }
            saveAddress({
              ...result.data,
              id: editing?.id || crypto.randomUUID(),
            });
            setEditing(undefined);
            setError("");
          }}
        >
          {(
            ["name", "phone", "address", "city", "state", "pincode"] as const
          ).map((key) => (
            <label
              className={`field ${key === "address" ? "field--wide" : ""}`}
              key={key}
            >
              {key === "name"
                ? "Full Name"
                : key.charAt(0).toUpperCase() + key.slice(1)}
              <input
                name={key}
                required
                defaultValue={editing?.[key] || ""}
                maxLength={key === "phone" ? 10 : key === "pincode" ? 6 : 250}
                inputMode={
                  key === "phone" || key === "pincode" ? "numeric" : undefined
                }
              />
            </label>
          ))}
          <p role="alert" className="field-error field--wide">
            {error}
          </p>
          <button className="button" type="submit">
            Save Address
          </button>
          <button
            type="button"
            className="button button--secondary"
            onClick={() => setEditing(undefined)}
          >
            Cancel
          </button>
        </form>
      )}
      <div className="address-list">
        {addresses.map((a) => (
          <article key={a.id}>
            <h3>{a.name}</h3>
            <p>
              {a.address}
              <br />
              {a.city}, {a.state} {a.pincode}
              <br />
              +91 {a.phone}
            </p>
            <div>
              <button
                className="button button--secondary"
                onClick={() => {
                  setEditing(a);
                  setError("");
                }}
              >
                <Pencil size={16} />
                Edit
              </button>
              <button
                className="icon-button"
                aria-label={`Remove address for ${a.name}`}
                onClick={() => removeAddress(a.id)}
              >
                <Trash2 size={19} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {!addresses.length && editing === undefined && (
        <div className="account-empty">
          <MapPin size={34} />
          <h3>A place to call home.</h3>
          <p>You haven’t saved an address yet.</p>
        </div>
      )}
    </section>
  );
}
export function AccountOrder({ id }: { id: string }) {
  const order = useCommerce((s) => s.orders.find((o) => o.id === id));
  const hydrated = useCommerce((s) => s.hydrated);
  if (!hydrated) return <p>Loading your order…</p>;
  if (!order)
    return (
      <EmptyState
        title="Order not found on this device."
        description="Only demo orders created in this browser are available here."
        action="View your orders"
        href="/account/orders"
      />
    );
  return (
    <>
      <h2 className="account-order-title">{order.id}</h2>
      <p className="demo-notice">
        This is a demo order. No payment or shipment was created.
      </p>
      <OrderTimeline />
      <OrderReceipt order={order} />
      <div className="account-order-actions">
        <ButtonLink href={`/track-order?reference=${id}`}>
          Track Demo Order
        </ButtonLink>
        <ButtonLink href="/account/orders" secondary>
          All Orders
        </ButtonLink>
      </div>
    </>
  );
}
export function Wishlist() {
  const wishlist = useCommerce((s) => s.wishlist);
  const hydrated = useCommerce((s) => s.hydrated);
  if (!hydrated) return <div className="skeleton-loader" />;
  const saved = products.filter((p) => wishlist.includes(p.id));
  return saved.length ? (
    <ProductGrid items={saved} />
  ) : (
    <EmptyState
      title="Save a little inspiration."
      description="Tap the heart on a piece you love. Your favourites will be right here."
    />
  );
}
