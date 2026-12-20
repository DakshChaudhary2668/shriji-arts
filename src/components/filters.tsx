"use client";
import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { Dialog } from "./dialog";
import { products } from "@/data/catalogue";
export function FilterSidebar({
  params,
  path,
}: {
  params: Record<string, string>;
  path: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [price, setPrice] = useState(params.max || "5000");
  const router = useRouter();
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = new URLSearchParams(params);
    next.delete("page");
    for (const key of ["max", "material", "size", "available"])
      next.delete(key);
    new FormData(e.currentTarget).forEach((value, key) => {
      if (value) next.set(key, String(value));
    });
    startTransition(() => router.push(`${path}?${next}`));
    setOpen(false);
  }
  const form = (prefix: string) => (
    <form className="filter-form" onSubmit={submit} aria-busy={pending}>
      <div className="filter-heading">
        <h2>Filter</h2>
        <a href={path} className="text-link">
          Clear All
        </a>
      </div>
      <details open>
        <summary>
          Price Range
          <ChevronDown size={17} />
        </summary>
        <label htmlFor={`${prefix}-max`}>Maximum price in ₹</label>
        <input
          className="price-range"
          type="range"
          min="0"
          max="5000"
          step="1"
          value={price}
          aria-label="Maximum price slider"
          onChange={(event) => setPrice(event.target.value)}
        />
        <input
          id={`${prefix}-max`}
          type="number"
          name="max"
          min="0"
          max="5000"
          step="1"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />
        <p className="muted">₹0 to ₹{Number(price).toLocaleString("en-IN")}</p>
      </details>
      <details open>
        <summary>
          Material
          <ChevronDown size={17} />
        </summary>
        <fieldset id={`${prefix}-material`} className="material-options">
          <legend className="visually-hidden">Filter by material</legend>
          {[
            ["", "All materials"],
            ["resin", "Resin / Polyresin"],
            ["marble dust", "Marble dust"],
            ["unspecified", "Not specified"],
          ].map(([value, label]) => (
            <label className="check-label" key={value}>
              <input
                type="radio"
                name="material"
                value={value}
                defaultChecked={(params.material || "") === value}
              />
              {label}
            </label>
          ))}
        </fieldset>
        <p className="muted">Only confirmed catalogue materials are listed.</p>
      </details>
      <details>
        <summary>
          Size
          <ChevronDown size={17} />
        </summary>
        <label htmlFor={`${prefix}-size`}>Catalogue dimensions</label>
        <select
          id={`${prefix}-size`}
          name="size"
          defaultValue={params.size || ""}
        >
          <option value="">All sizes</option>
          {[
            ...new Set(
              products
                .map((p) => p.size)
                .filter((size): size is string => !!size),
            ),
          ].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
          <option value="unspecified">Dimensions not yet confirmed</option>
        </select>
      </details>
      <details open>
        <summary>
          Availability
          <ChevronDown size={17} />
        </summary>
        <label className="check-label">
          <input
            type="checkbox"
            name="available"
            value="true"
            defaultChecked={params.available === "true"}
          />
          Available items only
        </label>
      </details>
      <button className="button full-width" type="submit" disabled={pending}>
        {pending ? "Applying filters…" : "Apply filters"}
      </button>
    </form>
  );
  return (
    <>
      <button
        className="button button--secondary mobile-filter-button"
        onClick={() => setOpen(true)}
      >
        <SlidersHorizontal size={18} />
        Filter products
      </button>
      <aside className="filter-sidebar">{form("desktop")}</aside>
      <Dialog
        title="Filter products"
        open={open}
        onClose={() => setOpen(false)}
      >
        {form("mobile")}
      </Dialog>
    </>
  );
}
export function SortSelect({
  params,
  path,
}: {
  params: Record<string, string>;
  path: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <label className="sort-control">
      Sort by
      <select
        aria-label="Sort products"
        aria-busy={pending}
        disabled={pending}
        value={params.sort || "featured"}
        onChange={(e) => {
          const next = new URLSearchParams(params);
          next.set("sort", e.target.value);
          next.delete("page");
          startTransition(() => router.push(`${path}?${next}`));
        }}
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="name">Name: A to Z</option>
      </select>
    </label>
  );
}
