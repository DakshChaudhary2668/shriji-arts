import { notFound } from "next/navigation";
import { products } from "@/data/catalogue";
import { catalogueService } from "@/lib/api/catalogue";
import { Breadcrumbs } from "@/components/ui";
import {
  ProductGallery,
  ProductPurchase,
  ProductTabs,
} from "@/components/product-detail";
import { ProductViewEvent } from "@/components/commerce-controls";
import { ProductCarousel } from "@/components/carousel";
import { ProductCard } from "@/components/products";
import { BreadcrumbSchema, JsonLd, pageMetadata, siteUrl } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await catalogueService.bySlug(slug);
  return p
    ? {
        ...pageMetadata(p.shortName, p.description, `/products/${slug}`),
        openGraph: {
          title: p.shortName,
          description: p.description,
          images: [p.images[0]],
        },
      }
    : {};
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await catalogueService.bySlug(slug);
  if (!p) notFound();
  return (
    <>
      <div className="container product-page">
        <Breadcrumbs
          items={[{ label: "Shop", href: "/shop" }, { label: p.shortName }]}
        />
        <div className="product-layout">
          <div className="product-visual-column">
            <ProductGallery product={p} />
            <ProductTabs product={p} />
          </div>
          <div className="product-purchase-column">
            <section className="product-information">
              <p className="eyebrow">
                The Shriji Art collection
                <span />
              </p>
              <h1>{p.shortName}</h1>
              <ProductPurchase product={p} />
            </section>
            <section className="inline-related">
              <ProductCarousel
                title={
                  <>
                    You May <em>Also Like</em>
                  </>
                }
              >
                {products
                  .filter((x) => x.id !== p.id)
                  .slice(0, 6)
                  .map((x) => (
                    <ProductCard product={x} compact key={x.id} />
                  ))}
              </ProductCarousel>
            </section>
          </div>
        </div>
      </div>
      <ProductViewEvent product={p} />
      <EditorialMotion />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.description,
          image: p.images.map((i) => siteUrl + i),
          sku: p.id,
          brand: { "@type": "Brand", name: "Shriji Art" },
          offers: {
            "@type": "Offer",
            url: `${siteUrl}/products/${p.slug}`,
            price: p.price / 100,
            priceCurrency: "INR",
            availability: p.available
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
          ...(p.material ? { material: p.material } : {}),
        }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: p.shortName, path: `/products/${slug}` },
        ]}
      />
    </>
  );
}
import { EditorialMotion } from "@/components/editorial-motion";
