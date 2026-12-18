import { RecentOrders } from "@/components/account";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "My Orders",
  "View your Shriji Art demo orders.",
  "/account/orders",
  true,
);
export default function Orders() {
  return (
    <section className="panel">
      <h2>My Orders</h2>
      <RecentOrders all />
    </section>
  );
}
