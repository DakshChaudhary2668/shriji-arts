import { CartPage } from "@/components/cart";
import { Breadcrumbs, PageHeading, TrustStrip } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Your Cart",
  "Review the pieces in your Shriji Art shopping bag.",
  "/cart",
  true,
);
export default function Cart() {
  return (
    <section className="commerce-scene">
      <div className="container commerce-page cart-page">
        <Breadcrumbs items={[{ label: "Your Cart" }]} />
        <PageHeading
          title={
            <>
              Your <em>Cart</em>
            </>
          }
        />
        <CartPage />
      </div>
      <TrustStrip />
    </section>
  );
}
