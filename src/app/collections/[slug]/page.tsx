import { notFound } from "next/navigation";
import { CataloguePage, type SearchValues } from "@/components/catalogue-page";
import { collections, getCollection } from "@/data/catalogue";
import { BreadcrumbSchema, pageMetadata } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCollection(slug);
  return c
    ? pageMetadata(
        `${c.name} Collection`,
        c.description,
        `/collections/${slug}`,
      )
    : {};
}
export default async function Collection({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchValues>;
}) {
  const { slug } = await params;
  if (!getCollection(slug)) notFound();
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Collections", path: "/shop" },
          { name: getCollection(slug)!.name, path: `/collections/${slug}` },
        ]}
      />
      <CataloguePage slug={slug} search={await searchParams} />
    </>
  );
}
