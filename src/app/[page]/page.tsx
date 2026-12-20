import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { supportPages } from "@/data/support";
import { Breadcrumbs, PageHeading } from "@/components/ui";
import { ContactForm, TrackOrder, PrivacyControls } from "@/components/support";
import { pageMetadata } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(supportPages).map((page) => ({ page }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const p = supportPages[page];
  return p
    ? pageMetadata(
        p.title,
        p.description,
        `/${page}`,
        p.type === "legal" || p.type === "track",
      )
    : {};
}
export default async function SupportPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const p = supportPages[page];
  if (!p) notFound();
  return (
    <div
      className={`container support-page ${p.type === "legal" ? "legal-page" : ""}`}
    >
      <Breadcrumbs items={[{ label: p.title }]} />
      <PageHeading title={p.title} description={p.description} />
      {p.type === "contact" ? (
        <ContactForm />
      ) : p.type === "track" ? (
        <Suspense fallback={<div className="skeleton-loader" />}>
          <TrackOrder />
        </Suspense>
      ) : p.type === "faq" ? (
        <div className="faq-list">
          {p.sections?.map((s, i) => (
            <details key={s.heading} open={i === 0}>
              <summary>
                {s.heading}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{s.body}</p>
            </details>
          ))}
          <div className="faq-contact">
            <h2>Still looking for an answer?</h2>
            <Link className="button" href="/contact">
              Speak with Shriji Art
            </Link>
          </div>
        </div>
      ) : (
        <article className="legal-content">
          <p className="demo-notice">
            Placeholder / Awaiting approved policy content
          </p>
          {p.sections?.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          {page === "privacy-policy" && <PrivacyControls />}
          <Link href="/contact" className="text-link">
            Contact Shriji Art
          </Link>
        </article>
      )}
      <EditorialMotion />
    </div>
  );
}
import { EditorialMotion } from "@/components/editorial-motion";
