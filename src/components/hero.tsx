"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
const slides = [
  {
    image: "/images/hero/krishna-v2.webp",
    alt: "Krishna sculpture in warm golden light",
    label: "Handcrafted idols & décor",
    head: (
      <>
        Art Rooted
        <br />
        in <em>Devotion</em>
      </>
    ),
    copy: "Timeless idols and home décor that bring spirituality, positivity and elegance to modern homes.",
    href: "/shop",
  },
  {
    image: "/images/hero/hanuman-v2.webp",
    alt: "Hanuman sculpture against a warm temple landscape",
    label: "The Hanuman Ji collection",
    head: (
      <>
        A Symbol of
        <br />
        <em>Unwavering Faith</em>
      </>
    ),
    copy: "Explore sculptures inspired by strength, devotion and the quiet power of belief.",
    href: "/collections/hanuman",
  },
  {
    image: "/images/hero/about-krishna-v2.webp",
    alt: "Detail of a Krishna sculpture with a flute",
    label: "Meaningful pieces, everyday spaces",
    head: (
      <>
        A Little Art.
        <br />
        <em>A Lot of Meaning.</em>
      </>
    ),
    copy: "Find a thoughtful piece for your home, your daily rituals or someone you cherish.",
    href: "/collections/gifting",
  },
];
export function Hero() {
  const [active, setActive] = useState(0);
  const [hasChanged, setHasChanged] = useState(false);
  const slide = slides[active];
  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      <div className="hero-foliage" aria-hidden="true" />
      <div className="hero-art">
        <div
          className={`hero-scene ${hasChanged ? "hero-scene--transition" : ""}`}
          key={slide.image}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            sizes="(max-width: 700px) 120vw, (max-width: 1600px) 100vw, 1600px"
            preload
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="hero-scrim" />
      <div className="container hero-container">
        <div className="hero-copy" aria-live="polite">
          <p className="eyebrow">
            {slide.label}
            <span />
          </p>
          <h1>{slide.head}</h1>
          <p className="hero-description">{slide.copy}</p>
          <div className="hero-actions">
            <Link className="button button--ivory" href={slide.href}>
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
        <div
          className="hero-indicators"
          role="group"
          aria-label="Select featured slide"
        >
          {slides.map((s, i) => (
            <button
              key={i}
              aria-label={`Show slide 0${i + 1}: ${s.label}`}
              aria-pressed={active === i}
              onClick={() => {
                setHasChanged(true);
                setActive(i);
              }}
            >
              <span>0{i + 1}</span>
              <i
                style={{ transform: active === i ? "scaleY(1)" : "scaleY(0)" }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
