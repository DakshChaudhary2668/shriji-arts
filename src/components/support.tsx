"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { z } from "zod";
import { useCommerce } from "@/stores/commerce";
import { hasAnalyticsAdapter, setAnalyticsConsent } from "@/lib/analytics";
import { OrderTimeline, OrderReceipt } from "./order";
import { commerceDemoEnabled } from "@/config/store";
import { ServiceAvailability } from "./service-availability";
export function ContactForm() {
  const [error, setError] = useState("");
  return (
    <div className="contact-layout">
      <section>
        <h2>We’re here to help.</h2>
        <p>
          Choosing a piece, gifting, bulk orders or a question about an existing
          order. Speak with Shriji Art.
        </p>
        <a href="mailto:shrijiart108@gmail.com">
          <Mail size={23} />
          shrijiart108@gmail.com
        </a>
        <a href="tel:+918810544623">
          <Phone size={23} />
          +91 88105 44623
        </a>
        <p className="muted">India</p>
      </section>
      <form
        className="panel form-stack"
        onSubmit={(e) => {
          e.preventDefault();
          const values = Object.fromEntries(new FormData(e.currentTarget));
          const result = z
            .object({
              name: z.string().trim().min(2),
              email: z.email(),
              message: z.string().trim().min(10).max(3000),
            })
            .safeParse(values);
          if (!result.success) {
            setError(
              "Please enter your name, a valid email and a message of at least 10 characters.",
            );
            return;
          }
          const { name, email, message } = result.data;
          window.location.href = `mailto:shrijiart108@gmail.com?subject=${encodeURIComponent(`Shriji Art enquiry from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nReply to: ${email}\n\n${message}`)}`;
          setError(
            "Your email app will open with a draft. Send it there when you are ready.",
          );
        }}
      >
        <h2>A personal conversation</h2>
        <label>
          Your Name
          <input
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
          />
        </label>
        <label>
          Email Address
          <input name="email" required type="email" autoComplete="email" />
        </label>
        <label>
          How can we help?
          <textarea name="message" required minLength={10} maxLength={3000} />
        </label>
        <button className="button" type="submit">
          Prepare Email
          <ArrowRight size={18} />
        </button>
        <p className="form-status" role="status">
          {error ||
            "This form opens your email app. It does not send messages automatically."}
        </p>
      </form>
    </div>
  );
}
export function TrackOrder() {
  const params = useSearchParams();
  const [reference, setReference] = useState(params.get("reference") || "");
  const [searched, setSearched] = useState(params.get("reference") || "");
  const orders = useCommerce((s) => s.orders);
  const hydrated = useCommerce((s) => s.hydrated);
  const order = orders.find((o) => o.id === searched.trim().toUpperCase());
  if (!commerceDemoEnabled) return <ServiceAvailability kind="tracking" />;
  return (
    <div className="tracking-page">
      <form
        className="panel form-stack"
        onSubmit={(e) => {
          e.preventDefault();
          setSearched(reference);
        }}
      >
        <h2>Follow your piece</h2>
        <p className="muted">
          This preview looks up demo orders saved on this device. For a real
          order, contact Shriji Art.
        </p>
        <label>
          Order Reference
          <input
            name="reference"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="DEMO-XXXXXXXX"
            required
            maxLength={40}
          />
        </label>
        <button className="button" type="submit">
          Track Demo Order
          <ArrowRight size={18} />
        </button>
      </form>
      {searched &&
        (!hydrated ? (
          <p className="tracking-result" role="status">
            Loading saved demo orders…
          </p>
        ) : order ? (
          <section className="tracking-result">
            <p className="demo-notice">
              Demo order. No real shipment or delivery timeline exists.
            </p>
            <OrderTimeline />
            <OrderReceipt order={order} />
          </section>
        ) : (
          <p role="status" className="tracking-result panel">
            No matching demo order is saved on this device. For help with a real
            order, email{" "}
            <a className="text-link" href="mailto:shrijiart108@gmail.com">
              shrijiart108@gmail.com
            </a>
            .
          </p>
        ))}
    </div>
  );
}
export function PrivacyControls() {
  const [message, setMessage] = useState("");
  const analyticsAvailable = hasAnalyticsAdapter();
  return (
    <div className="privacy-controls">
      <p>
        Optional analytics is off. Your bag and wishlist are saved in this
        browser. Analytics consent is separate from accepting terms.
      </p>
      <button
        className="button button--secondary"
        onClick={() => {
          setAnalyticsConsent("denied");
          setMessage(
            "Optional analytics consent withdrawn. Your shopping bag is unchanged.",
          );
        }}
      >
        Disable Optional Analytics
      </button>
      <button
        className="button button--secondary"
        disabled={!analyticsAvailable}
        aria-describedby="analytics-availability"
        onClick={() => {
          setAnalyticsConsent("granted");
          setMessage("Optional analytics preference saved.");
        }}
      >
        Allow Optional Analytics
      </button>
      <p id="analytics-availability" className="muted">
        Optional analytics is currently unavailable. You can withdraw a
        previously saved preference at any time.
      </p>
      <p role="status">{message}</p>
    </div>
  );
}
