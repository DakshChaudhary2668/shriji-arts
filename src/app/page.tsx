import { Hero } from "@/components/hero";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flower2, Diamond, Leaf } from "lucide-react";
import { collections } from "@/data/catalogue";
import { catalogueService } from "@/lib/api/catalogue";
import { ButtonLink } from "@/components/ui";
import { ProductCard } from "@/components/products";
import { ProductCarousel } from "@/components/carousel";
import { Newsletter } from "@/components/newsletter";
import { EditorialMotion } from "@/components/editorial-motion";
export default async function Home() {
  const { items: products } = await catalogueService.query(
    new URLSearchParams(),
  );
  return (
    <>
      <Hero />
      <section
        className="collection-section container"
        aria-label="Shop by collection"
      >
        <div className="collection-grid">
          {collections.slice(0, 4).map((c) => (
            <Link
              className="collection-card"
              href={`/collections/${c.slug}`}
              key={c.slug}
            >
              <Image
                src={c.image}
                fill
                sizes="(max-width: 700px) 46vw, 25vw"
                alt={`${c.name} collection`}
              />
              <div>
                <h2>{c.name}</h2>
                <span>
                  <ArrowRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="purpose container">
        <div className="purpose-copy">
          <p className="eyebrow">
            The Shriji Art difference
            <span />
          </p>
          <h2>
            Crafted <br />
            with <em>Purpose</em>
          </h2>
          <p className="editorial-copy">
            More than décor, expressions of faith — inspired by tradition and
            chosen for modern homes.
          </p>
          <div className="craft-benefits">
            <span>
              <Flower2 size={31} />
              Traditional
              <br />
              craftsmanship
            </span>
            <span>
              <Diamond size={31} />
              Premium
              <br />
              quality
            </span>
            <span>
              <Leaf size={31} />
              Inspired
              <br />
              by India
            </span>
          </div>
          <ButtonLink href="/about">Know Our Story</ButtonLink>
        </div>
        <div className="purpose-art">
          <Image
            src="/images/editorial/hanuman-v2.webp"
            alt="Close-up of a Hanuman sculpture in golden light"
            fill
            sizes="(max-width: 700px) 100vw, 60vw"
          />
        </div>
      </section>
      <section className="featured">
        <div className="featured-art">
          <Image
            src="/images/hero/hanuman-v2.webp"
            alt="Hanuman sculpture overlooking a temple landscape"
            fill
            sizes="(max-width: 700px) 100vw, 65vw"
          />
        </div>
        <div className="container">
          <div className="featured-copy">
            <p className="eyebrow">
              Featured collection
              <span />
            </p>
            <h2>
              Hanuman Ji
              <br />
              <em>Collection</em>
            </h2>
            <p>
              A symbol of strength, devotion
              <br />
              and unwavering faith.
            </p>
            <ButtonLink className="button--ivory" href="/collections/hanuman">
              Explore Collection
            </ButtonLink>
          </div>
        </div>
      </section>
      <ProductCarousel
        title={
          <>
            Our <br />
            Best Sellers
          </>
        }
      >
        {[...products.slice(0, 4), ...products.slice(4, 7)].map((p) => (
          <ProductCard product={p} compact key={p.id} />
        ))}
      </ProductCarousel>
      <section className="newsletter-band">
        <div className="newsletter-art">
          <Image
            src="/images/editorial/newsletter-v2.webp"
            alt="A lotus lamp and flowers in warm light"
            fill
            sizes="40vw"
          />
        </div>
        <div className="container newsletter-content">
          <div>
            <h2>
              <em>Join the Shriji Art Family</em>
            </h2>
            <p>Discover new arrivals and meaningful collections.</p>
          </div>
          <Newsletter />
        </div>
      </section>
      <EditorialMotion />
    </>
  );
}
