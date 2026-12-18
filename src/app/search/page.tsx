import { ProductGrid } from "@/components/products";
import { Breadcrumbs, EmptyState, PageHeading } from "@/components/ui";
import { catalogueService } from "@/lib/api/catalogue";
import { pageMetadata } from "@/lib/seo";
import { Search } from "lucide-react";
import { SearchEvent } from "@/components/search-event";
export const metadata = pageMetadata(
  "Search the Collection",
  "Find your next meaningful Shriji Art piece.",
  "/search",
  true,
);
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.slice(0, 200) : "";
  const items = q
    ? (await catalogueService.query(new URLSearchParams({ q }))).items
    : [];
  return (
    <div className="container search-page">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <PageHeading
        title={
          <>
            Find Your <em>Piece</em>
          </>
        }
      />
      <form action="/search" className="search-page-form">
        <label className="visually-hidden" htmlFor="search-query">
          Search products
        </label>
        <div className="input-action">
          <input
            id="search-query"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Krishna, Hanuman, gifts for home…"
            maxLength={200}
            required
          />
          <button className="icon-button" aria-label="Search">
            <Search size={22} />
          </button>
        </div>
      </form>
      {q && (
        <p className="search-count">
          {items.length} results for “{q}”
        </p>
      )}
      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <EmptyState
          title={q ? "No pieces found." : "What speaks to you?"}
          description={
            q
              ? "Try another name, deity or collection."
              : "Search for a sculpture, a meaningful gift or a little something for home."
          }
        />
      )}
      <SearchEvent query={q} />
    </div>
  );
}
