import { AccountOrder } from "@/components/account";
import { pageMetadata } from "@/lib/seo";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return pageMetadata(
    `Order ${id}`,
    "View a local demo order.",
    "/account/orders/" + encodeURIComponent(id),
    true,
  );
}
export default async function Order({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AccountOrder id={id} />;
}
