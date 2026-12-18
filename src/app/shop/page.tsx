import { CataloguePage, type SearchValues } from "@/components/catalogue-page";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Shop the Collection",
  "Explore spiritual sculptures, home décor and meaningful gifts from Shriji Art.",
  "/shop",
);
export default async function Shop({
  searchParams,
}: {
  searchParams: Promise<SearchValues>;
}) {
  return <CataloguePage search={await searchParams} />;
}
