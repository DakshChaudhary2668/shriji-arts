"use client";
import { useEffect } from "react";
export function EditorialMotion() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const target = document.querySelector(".collection-section");
    if (!target) return;
    const enabled = window.matchMedia(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
          .then(([{ gsap }, { ScrollTrigger }]) => {
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);
            const media = gsap.matchMedia();
            media.add(
              "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
              () => {
                const timeline = gsap.timeline({
                  scrollTrigger: {
                    trigger: target,
                    start: "top 92%",
                    once: true,
                  },
                  defaults: { duration: 0.65, ease: "power3.out" },
                });
                timeline.fromTo(
                  ".collection-card",
                  { y: 22, opacity: 0.7 },
                  { y: 0, opacity: 1, stagger: 0.08 },
                );
                gsap.fromTo(
                  ".purpose-copy h2",
                  { y: 16, opacity: 0.8 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    ease: "power3.out",
                    scrollTrigger: {
                      trigger: ".purpose",
                      start: "top 85%",
                      once: true,
                    },
                  },
                );
                gsap.fromTo(
                  ".featured-art",
                  { y: -18 },
                  {
                    y: 18,
                    ease: "none",
                    scrollTrigger: {
                      trigger: ".featured",
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 0.6,
                      invalidateOnRefresh: true,
                    },
                  },
                );
              },
            );
            document.fonts.ready.then(() => {
              if (!cancelled) ScrollTrigger.refresh();
            });
            cleanup = () => media.revert();
          })
          .catch(() => {
            /* Editorial effects are optional; the store stays usable without them. */
          });
      },
      { rootMargin: "200px" },
    );
    const observe = () => {
      if (enabled.matches && !cleanup) observer.observe(target);
    };
    observe();
    enabled.addEventListener("change", observe);
    return () => {
      cancelled = true;
      enabled.removeEventListener("change", observe);
      observer.disconnect();
      cleanup?.();
    };
  }, []);
  return null;
}
