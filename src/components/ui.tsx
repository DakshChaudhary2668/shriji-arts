import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Flower2,
  Truck,
  Headphones,
  Diamond,
  Leaf,
} from "lucide-react";
import type { ReactNode } from "react";
export function ButtonLink({
  href,
  children,
  secondary = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <Link
      className={`button ${secondary ? "button--secondary" : ""} ${className}`}
      href={href}
    >
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <Link href="/">Home</Link>
      {items.map((item, i) => (
        <span key={i}>
          <ChevronRight size={14} aria-hidden="true" />
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function EmptyState({
  title,
  description,
  action = "Explore the collections",
  href = "/shop",
}: {
  title: string;
  description: string;
  action?: string;
  href?: string;
}) {
  return (
    <div className="empty-state">
      <Flower2 size={44} strokeWidth={1} aria-hidden="true" />
      <h2>{title}</h2>
      <p>{description}</p>
      <ButtonLink href={href}>{action}</ButtonLink>
    </div>
  );
}
export function TrustStrip() {
  return (
    <div className="trust-strip container">
      {[
        [Flower2, "Thoughtfully selected"],
        [Diamond, "Details that matter"],
        [Leaf, "Inspired by India"],
        [Truck, "Delivery across India"],
        [Headphones, "Dedicated support"],
      ].map(([Icon, title]) => {
        const Glyph = Icon as typeof Flower2;
        return (
          <div key={title as string}>
            <Glyph size={32} strokeWidth={1.3} aria-hidden="true" />
            <span>{title as string}</span>
          </div>
        );
      })}
    </div>
  );
}
export function PageHeading({
  title,
  description,
}: {
  title: ReactNode;
  description?: string;
}) {
  return (
    <header className="page-heading">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
