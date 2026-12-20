import Image from "next/image";
import { EditorialMotion } from "@/components/editorial-motion";
import { Flower2, Diamond, Leaf, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "The Art of Devotion",
  "Discover Shriji Art, a collection of spiritual idols and home décor inspired by Indian traditions.",
  "/about",
);
export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-art">
          <Image
            src="/images/hero/about-krishna-v2.webp"
            alt="Krishna sculpture holding a flute"
            fill
            sizes="65vw"
            priority
          />
        </div>
        <div className="container">
          <p className="eyebrow">
            About Shriji Art
            <span />
          </p>
          <h1>
            The Art of Devotion,
            <br />
            <em>Crafted with Care</em>
          </h1>
          <p>
            Sculptures and décor that bring spirituality,
            <br />
            positivity and beauty into your home.
          </p>
        </div>
      </section>
      <section className="about-story container">
        <div className="about-story-image">
          <Image
            src="/images/editorial/ganesh-v3.webp"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            alt="Ganesh sculpture, flowers and a diya in warm light"
          />
        </div>
        <div>
          <p className="eyebrow">
            Our story
            <span />
          </p>
          <h2>
            Rooted in Tradition,
            <br />
            Made for <em>Modern Homes</em>
          </h2>
          <p>
            Shriji Art brings together spiritual sculptures, home décor and
            meaningful gifts. Our collection is inspired by the forms, symbols
            and traditions that are part of everyday life in India.
          </p>
          <p>
            From a quiet corner at home to a thoughtful gift, we believe a piece
            of art can carry personal meaning. Explore idols and decorative
            objects selected for the spaces and moments you cherish.
          </p>
          <p className="muted">
            For product materials, dimensions or specific care advice, our team
            is here to help.
          </p>
        </div>
      </section>
      <div className="about-values-heading container">
        <span />
        The Shriji Art Difference
        <span />
      </div>
      <section className="about-values container" aria-label="Our approach">
        {[
          [
            Flower2,
            "Thoughtful Details",
            "Sculptural forms and familiar symbols, chosen with care.",
          ],
          [
            Diamond,
            "Artful Design",
            "Pieces that bring character to everyday spaces.",
          ],
          [
            Leaf,
            "Indian Inspiration",
            "A collection rooted in devotion and cultural expression.",
          ],
          [
            ShieldCheck,
            "Here to Help",
            "Speak with us about your piece before you choose.",
          ],
        ].map(([Icon, title, copy]) => {
          const Glyph = Icon as typeof Flower2;
          return (
            <div key={title as string}>
              <Glyph size={44} />
              <div>
                <h2>{title as string}</h2>
                <p>{copy as string}</p>
              </div>
            </div>
          );
        })}
      </section>
      <section className="about-promise container">
        <div>
          <Image
            src="/images/hero/hanuman-v2.webp"
            fill
            sizes="45vw"
            alt="Hanuman sculpture and temple landscape"
          />
        </div>
        <section>
          <h2>Our Promise to You</h2>
          <p>
            Meaningful pieces. Clear product information. A personal
            conversation when you need one. We want you to feel connected to the
            art you bring home.
          </p>
          <div className="promise-benefits">
            <span>
              <Diamond size={30} />
              Details that matter
            </span>
            <span>
              <Leaf size={30} />
              Chosen with care
            </span>
            <span>
              <Flower2 size={30} />
              For your home
            </span>
          </div>
          <ButtonLink href="/shop" className="button--ivory">
            Explore Our Collections
          </ButtonLink>
        </section>
      </section>
      <EditorialMotion />
    </>
  );
}
