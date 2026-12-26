import { Suspense } from "react";
import { OrderConfirmation } from "@/components/order";
import { ProductCarousel } from "@/components/carousel";
import { ProductCard } from "@/components/products";
import { products } from "@/data/catalogue";
import { pageMetadata } from "@/lib/seo";
import { PageLoading } from "@/components/page-loading";
import { commerceDemoEnabled } from "@/config/store";
import { ServiceAvailability } from "@/components/service-availability";
export const metadata = pageMetadata(
  "Order Information",
  "Get help with your Shriji Art order.",
  "/order/success",
  true,
);
export default function Success() {
  if (!commerceDemoEnabled) return <ServiceAvailability kind="order" />;
  return (
    <>
      <Suspense fallback={<PageLoading />}>
        <OrderConfirmation />
      </Suspense>
      <ProductCarousel
        layout="above"
        title={
          <>
            You May <em>Also Like</em>
          </>
        }
      >
        {products.slice(4, 10).map((p) => (
          <ProductCard key={p.id} product={p} compact />
        ))}
      </ProductCarousel>
    </>
  );
}
