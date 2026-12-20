import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { catalogueService } from "@/lib/api/catalogue";
import { getCollection, collections } from "@/data/catalogue";
import { cataloguePage, subcategoryHref } from "@/lib/commerce";
import { FilterSidebar, SortSelect } from "./filters";
import { ProductGrid } from "./products";
import { EditorialMotion } from "./editorial-motion";
import { CategoryTabImage, type SpiritualCategory } from "./category-tab-image";
import { Breadcrumbs, EmptyState, TrustStrip } from "./ui";
export type SearchValues = Record<string, string | string[] | undefined>;
export async function CataloguePage({
  slug,
  search = {},
}: {
  slug?: string;
  search?: SearchValues;
}) {
  const collection = slug ? getCollection(slug) : undefined;
  const path = slug ? `/collections/${slug}` : "/shop";
  const params = Object.fromEntries(
    Object.entries(search).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    ),
  );
  const { items: all } = await catalogueService.query(
    new URLSearchParams(params),
    slug,
  );
  const pageSize = 8;
  const pages = Math.max(1, Math.ceil(all.length / pageSize));
  const page = cataloguePage(params.page, pages);
  const items = all.slice((page - 1) * pageSize, page * pageSize);
  const pagelink = (n: number) => {
    const q = new URLSearchParams(params);
    q.set("page", String(n));
    return `${path}?${q}`;
  };
  return (
    <>
      <section className="collection-hero">
        <div className="collection-hero-art">
          <Image
            src={
              slug === "hanuman"
                ? "/images/hero/hanuman-v2.webp"
                : "/images/hero/ganesh-v2.webp"
            }
            fill
            sizes="65vw"
            alt={`${collection?.name || "Shriji Art"} collection artwork`}
            priority
          />
        </div>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Collections", href: "/shop" },
              { label: collection?.name || "All products" },
            ]}
          />
          <h1>
            {collection?.name || "Our"} <em>Collection</em>
          </h1>
          <p>
            {collection?.description ||
              "Idols, décor and meaningful pieces. Find the one that feels like you."}
          </p>
        </div>
      </section>
      <div className="container catalogue-container">
        {slug !== "spiritual" && slug !== "hanuman" && (
          <nav className="category-tabs" aria-label="Collections">
            <Link href="/shop" className={!slug ? "selected" : ""}>
              All pieces
            </Link>
            {collections.map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className={slug === c.slug ? "selected" : ""}
              >
                {c.name}
              </Link>
            ))}
          </nav>
        )}
        {(slug === "spiritual" || slug === "hanuman") && (
          <nav className="category-tabs deity-tabs" aria-label="Deity">
            <Link
              href={subcategoryHref(path, params)}
              className={!params.sub ? "selected" : ""}
              aria-current={!params.sub ? "page" : undefined}
            >
              <CategoryTabImage category="all" />
              All {collection?.name}
            </Link>
            {["Krishna", "Ganesh", "Hanuman", "Shiva", "Buddha", "Lakshmi"].map(
              (s) => {
                return (
                  <Link
                    key={s}
                    href={subcategoryHref(path, params, s)}
                    className={params.sub === s ? "selected" : ""}
                    aria-current={params.sub === s ? "page" : undefined}
                  >
                    <CategoryTabImage
                      category={s.toLowerCase() as SpiritualCategory}
                    />
                    {s}
                  </Link>
                );
              },
            )}
          </nav>
        )}
        <div className="catalogue-layout">
          <FilterSidebar
            key={JSON.stringify(params)}
            params={params}
            path={path}
          />
          <section
            className="catalogue-results"
            aria-label="Collection products"
          >
            <div className="results-header">
              <p role="status">
                {all.length} {all.length === 1 ? "Product" : "Products"}
              </p>
              <SortSelect params={params} path={path} />
            </div>
            {items.length ? (
              <ProductGrid items={items} />
            ) : (
              <EmptyState
                title="A little too specific?"
                description="No pieces match these filters. Try a different material or price range."
                action="Clear all filters"
                href={path}
              />
            )}
            <nav className="pagination" aria-label="Product pages">
              {page > 1 && (
                <Link href={pagelink(page - 1)} aria-label="Previous page">
                  <ArrowLeft size={17} />
                </Link>
              )}
              {Array.from({ length: pages }, (_, i) => (
                <Link
                  key={i}
                  href={pagelink(i + 1)}
                  aria-current={page === i + 1 ? "page" : undefined}
                >
                  {i + 1}
                </Link>
              ))}
              {page < pages && (
                <Link href={pagelink(page + 1)} aria-label="Next page">
                  <ArrowRight size={17} />
                </Link>
              )}
            </nav>
          </section>
        </div>
      </div>
      <TrustStrip />
      <EditorialMotion key={JSON.stringify(params)} />
    </>
  );
}
