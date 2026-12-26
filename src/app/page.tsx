import { Hero } from "@/components/hero";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flower2, Diamond, Leaf } from "lucide-react";
import { collections, bestsellerIds } from "@/data/catalogue";
import { catalogueService } from "@/lib/api/catalogue";
import { ButtonLink } from "@/components/ui";
import { ProductCard } from "@/components/products";
import { ProductPhoto } from "@/components/product-photo";
import { ProductCarousel } from "@/components/carousel";
import { Newsletter } from "@/components/newsletter";
import { EditorialMotion } from "@/components/editorial-motion";
export default async function Home() {
  const { items: products } = await catalogueService.query(
    new URLSearchParams(),
  );
  return (
    <div className="homepage">
      <Hero />
      <section
        className="collection-section container"
        aria-labelledby="home-collections-title"
      >
        <h2
          id="home-collections-title"
          className="home-collections-heading"
          data-home-reveal
        >
          Explore Our <em>Collections</em>
        </h2>
        <div className="collection-grid">
          {collections.slice(0, 4).map((c) => (
            <Link
              className="collection-card"
              href={`/collections/${c.slug}`}
              key={c.slug}
            >
              <div
                className={`collection-card-media ${c.productPhoto ? "collection-card-media--product" : ""}`}
              >
                {c.productId ? (
                  <ProductPhoto
                    product={products.find(
                      (product) => product.id === c.productId,
                    )!}
                    sizes="(max-width: 1000px) 45vw, 23vw"
                  />
                ) : (
                  <Image
                    src={c.image}
                    quality={c.productPhoto ? 90 : 75}
                    fill
                    sizes="(max-width: 1000px) 45vw, 23vw"
                    alt={c.imageAlt}
                  />
                )}
              </div>
              <div className="collection-card-caption">
                <h3>{c.name}</h3>
                <span>
                  <ArrowRight size={18} />
                </span>
              </div>
            </Link>
          ))}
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
          <div className="featured-copy" data-home-reveal>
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
        {bestsellerIds
          .map((id) => products.find((product) => product.id === id)!)
          .map((p) => (
            <ProductCard product={p} compact key={p.id} />
          ))}
      </ProductCarousel>
      <section className="purpose container">
        <div className="purpose-copy" data-home-reveal>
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
              For puja
              <br />
              &amp; home
            </span>
          </div>
          <ButtonLink href="/about">Know Our Story</ButtonLink>
        </div>
        <div className="purpose-art" data-home-reveal>
          <Image
            src="/images/editorial/hanuman-v2.webp"
            alt="Close-up of a Hanuman sculpture in golden light"
            fill
            sizes="(max-width: 700px) 100vw, 60vw"
          />
        </div>
      </section>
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
          <div data-home-reveal>
            <h2>
              <em>Join the Shriji Art Family</em>
            </h2>
            <p>Discover new arrivals and meaningful collections.</p>
          </div>
          <Newsletter />
        </div>
      </section>
      <EditorialMotion />
    </div>
  );
}
