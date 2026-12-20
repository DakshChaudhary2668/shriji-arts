import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
export function Hero() {
  return (
    <section className="hero" aria-labelledby="home-hero-title">
      <div className="hero-art">
        <div className="hero-scene">
          <Image
            src="/images/hero/krishna-v2.webp"
            alt="Krishna sculpture in warm golden light"
            fill
            sizes="(max-width: 700px) 120vw, (max-width: 1600px) 100vw, 1600px"
            preload
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="hero-scrim" />
      <div className="container hero-container">
        <div className="hero-copy">
          <p className="eyebrow">
            Handcrafted idols & décor
            <span />
          </p>
          <h1 id="home-hero-title">
            Art Rooted
            <br />
            in <em>Devotion</em>
          </h1>
          <p className="hero-description">
            Timeless idols and home décor that bring spirituality, positivity
            and elegance to modern homes.
          </p>
          <div className="hero-actions">
            <Link className="button button--ivory" href="/shop">
              Explore Collections
              <ArrowRight size={18} />
            </Link>
            <Link className="story-link" href="/about">
              <span>
                <Play size={14} aria-hidden="true" />
              </span>
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
