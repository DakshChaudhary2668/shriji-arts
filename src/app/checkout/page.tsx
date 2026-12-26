import { Checkout } from "@/components/checkout";
import { Breadcrumbs, PageHeading, TrustStrip } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { commerceDemoEnabled } from "@/config/store";
import { ServiceAvailability } from "@/components/service-availability";
export const metadata = pageMetadata(
  "Checkout",
  "Arrange your Shriji Art purchase and get help with your shopping bag.",
  "/checkout",
  true,
);
export default function CheckoutPage() {
  if (!commerceDemoEnabled) return <ServiceAvailability kind="checkout" />;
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
