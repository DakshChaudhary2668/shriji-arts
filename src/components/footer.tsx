import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Truck, ShieldCheck } from "lucide-react";
import { Newsletter } from "./newsletter";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/">
            <Image
              src="/images/brand/logo-light.png"
              width={230}
              height={80}
              alt="Shriji Art"
            />
          </Link>
          <p>Idols and décor that bring a little meaning to everyday spaces.</p>
          <a href="mailto:shrijiart108@gmail.com">
            <Mail size={16} />
            shrijiart108@gmail.com
          </a>
          <a href="tel:+918810544623">
            <Phone size={16} />
            +91 88105 44623
          </a>
        </div>
        <div>
          <h2>Shop</h2>
          {[
            ["All Products", "/shop"],
            ["Spiritual Idols", "/collections/spiritual"],
            ["Home Décor", "/collections/home-decor"],
            ["Car Dashboard", "/collections/car-dashboard"],
            ["Gifting", "/collections/gifting"],
          ].map(([s, h]) => (
            <Link key={h} href={h}>
              {s}
            </Link>
          ))}
        </div>
        <div>
          <h2>Support</h2>
          {[
            ["Contact Us", "/contact"],
            ["FAQs", "/faq"],
            ["Shipping & Delivery", "/shipping-policy"],
            ["Returns & Refunds", "/returns-policy"],
            ["Track Order", "/track-order"],
          ].map(([s, h]) => (
            <Link key={h} href={h}>
              {s}
            </Link>
          ))}
        </div>
        <div>
          <h2>Company</h2>
          {[
            ["About Us", "/about"],
            ["My Account", "/account"],
            ["Privacy Policy", "/privacy-policy"],
            ["Terms & Conditions", "/terms"],
            ["Wishlist", "/wishlist"],
          ].map(([s, h]) => (
            <Link key={h} href={h}>
              {s}
            </Link>
          ))}
        </div>
        <div className="footer-connected">
          <h2>Stay Connected</h2>
          <p>New arrivals, meaningful gifts and pieces to make your own.</p>
          <Newsletter footer />
          <div className="footer-benefits">
            <span>
              <Truck size={26} />
              Delivery across India
            </span>
            <span>
              <ShieldCheck size={26} />
              Guest checkout
            </span>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Shriji Art</p>
        <span>Design direction by VYRO Digital Agency</span>
        <Link href="/privacy-policy">Privacy & preferences</Link>
      </div>
    </footer>
  );
}
