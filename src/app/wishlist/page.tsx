import { Wishlist } from "@/components/account";
import { Breadcrumbs, PageHeading } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Your Wishlist",
  "Keep your favourite Shriji Art pieces in one place.",
  "/wishlist",
  true,
);
export default function WishlistPage() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: "Your Wishlist" }]} />
      <PageHeading
        title={
          <>
            Your <em>Wishlist</em>
          </>
        }
        description="A few things that speak to you."
      />
      <Wishlist />
    </div>
  );
}
