import { Addresses } from "@/components/account";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Saved Addresses",
  "Manage your local demo addresses.",
  "/account/addresses",
  true,
);
export default function AddressPage() {
  return <Addresses />;
}
