import { Checkout } from "@/components/checkout";
import { Breadcrumbs, PageHeading, TrustStrip } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Checkout",
  "Complete the Shriji Art guest checkout preview.",
  "/checkout",
  true,
);
export default function CheckoutPage() {
  return (
    <section className="commerce-scene">
      <div className="container commerce-page checkout-page">
        <Breadcrumbs items={[{ label: "Checkout" }]} />
        <PageHeading
          title={
            <>
              Check<em>out</em>
            </>
          }
          description="Complete your order in a few simple steps."
        />
        <Checkout />
      </div>
      <TrustStrip />
    </section>
  );
}
