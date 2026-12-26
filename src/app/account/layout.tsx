import Link from "next/link";
import { AccountSidebar } from "@/components/account";
import { Breadcrumbs, TrustStrip } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { commerceDemoEnabled } from "@/config/store";
import { ServiceAvailability } from "@/components/service-availability";
export const metadata = pageMetadata(
  "My Account",
  "Get help with your Shriji Art account and orders.",
  "/account",
  true,
);
export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!commerceDemoEnabled) return <ServiceAvailability kind="account" />;
  return (
    <>
      <section className="collection-hero account-hero">
        <div
          className="collection-hero-art"
          style={{
            backgroundImage: "url(/images/hero/ganesh-v2.webp)",
            backgroundSize: "cover",
          }}
        />
        <div className="container">
          <Breadcrumbs items={[{ label: "My Account" }]} />
          <h1>
            My <em>Account</em>
          </h1>
          <p>
            Manage your orders, addresses and favourite pieces in one place.
          </p>
        </div>
      </section>
      <div className="container account-page">
        <p className="demo-notice">
          Demo account / Data stays on this device.{" "}
          <Link className="text-link" href="/login">
            Sign-in integration is pending.
          </Link>
        </p>
        <div className="account-layout">
          <AccountSidebar />
          <div className="account-content">{children}</div>
        </div>
      </div>
      <TrustStrip />
    </>
  );
}
