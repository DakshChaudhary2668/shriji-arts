"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
export function ProductCarousel({
  children,
  title,
  layout = "side",
}: {
  children: ReactNode;
  title: ReactNode;
  layout?: "side" | "above";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);
  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const update = () => {
      setCanPrevious(rail.scrollLeft > 1);
      setCanNext(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1);
    };
    const frame = requestAnimationFrame(update);
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, []);
  function scroll(direction: number) {
    if (ref.current)
      ref.current.scrollBy({
        left: direction * ref.current.clientWidth * 0.8,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <section
      className={`bestsellers container ${layout === "above" ? "bestsellers--above" : ""}`}
    >
      <div className="carousel-heading">
        <h2>{title}</h2>
        <div className="carousel-controls">
          <button
            className="icon-button outlined"
            aria-label="Previous products"
            disabled={!canPrevious}
            onClick={() => scroll(-1)}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            className="icon-button outlined"
            aria-label="Next products"
            disabled={!canNext}
            onClick={() => scroll(1)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
        <Link href="/shop" className="text-link">
          Shop all pieces
        </Link>
      </div>
      <div
        className="product-rail"
        ref={ref}
        tabIndex={0}
        role="region"
        aria-label="Product carousel"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scroll(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            scroll(-1);
          }
        }}
      >
        {children}
      </div>
    </section>
  );
}
