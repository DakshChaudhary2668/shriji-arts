import Link from "next/link";
import { Mail, Phone, ShoppingBag } from "lucide-react";

const messages = {
  account: {
    title: "Your Shriji Art account",
    body: "Account access on this website is not available yet. For an existing order or help choosing a piece, speak with our team.",
  },
  checkout: {
    title: "Let’s bring your pieces home",
    body: "Online checkout on this website is not available yet. Your bag is saved on this device. You can shop on our existing store or contact us to arrange your order.",
  },
  order: {
    title: "Looking for an order?",
    body: "There is no confirmed order to display here. For an order placed with Shriji Art, contact our team with your order reference.",
  },
  tracking: {
    title: "Follow your order",
    body: "For a delivery update, share your order reference with our team by email or phone. Online tracking on this website is not available yet.",
  },
};

export function ServiceAvailability({ kind }: { kind: keyof typeof messages }) {
  const message = messages[kind];
  return (
    <section
      className="container service-availability"
      aria-labelledby="service-title"
    >
      <ShoppingBag size={32} strokeWidth={1.2} aria-hidden="true" />
      <h1 id="service-title">{message.title}</h1>
      <p>{message.body}</p>
      <div className="service-actions">
        <a className="button" href="https://shrijiart.com/shop/">
          Shop on our existing store
        </a>
        <Link
          className="button button--secondary"
          href={kind === "checkout" ? "/cart" : "/shop"}
        >
          {kind === "checkout" ? "Back to your bag" : "Explore the collection"}
        </Link>
      </div>
      <div className="service-contact">
        <a href="mailto:shrijiart108@gmail.com">
          <Mail size={18} aria-hidden="true" />
          shrijiart108@gmail.com
        </a>
        <a href="tel:+918810544623">
          <Phone size={18} aria-hidden="true" />
          +91 88105 44623
        </a>
      </div>
    </section>
  );
}
