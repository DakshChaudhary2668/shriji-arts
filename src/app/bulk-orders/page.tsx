import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Breadcrumbs, PageHeading } from "@/components/ui";
import { BulkEnquiry } from "@/components/bulk-enquiry";
import { pageMetadata, BreadcrumbSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Bulk & Custom Orders",
  "Discuss bulk orders and customization with Shriji Art. Share your preferred pieces and quantities for a personal enquiry.",
  "/bulk-orders",
);

export default function BulkOrdersPage() {
  return (
    <div className="container support-page bulk-page">
      <Breadcrumbs items={[{ label: "Bulk Orders" }]} />
      <PageHeading
        title="Bulk & Custom Orders"
        description="Meaningful pieces, chosen for your occasion."
      />
      <div className="bulk-actions">
        <a className="button" href="#bulk-enquiry">
          Start an enquiry
        </a>
        <Link className="text-link" href="/shop">
          Browse pieces
        </Link>
      </div>
      <div className="bulk-layout">
        <section
          className="bulk-introduction"
          aria-labelledby="bulk-intro-title"
        >
          <h2 id="bulk-intro-title">
            A personal conversation, from the first piece.
          </h2>
          <p>
            Planning gifts or a larger order? Shriji Art welcomes bulk and
            customized order enquiries. Tell us which pieces you have in mind
            and what would make them right for your occasion.
          </p>
          <p>
            The team will confirm what is possible, along with pricing and
            delivery, before you place an order.
          </p>
          <Link className="text-link" href="/shop">
            Browse pieces for your enquiry
          </Link>
          <div className="bulk-contact">
            <a href="mailto:shrijiart108@gmail.com">
              <Mail size={20} aria-hidden="true" />
              shrijiart108@gmail.com
            </a>
            <a href="tel:+918810544623">
              <Phone size={20} aria-hidden="true" />
              +91 88105 44623
            </a>
          </div>
        </section>
        <BulkEnquiry />
      </div>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Bulk Orders", path: "/bulk-orders" },
        ]}
      />
    </div>
  );
}
