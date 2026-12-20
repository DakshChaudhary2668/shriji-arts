"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useUi } from "@/stores/ui";
export function EditorialMotion() {
  const path = usePathname();
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    let loading = false;
    const home = path === "/";
    const targets = [
      ...document.querySelectorAll<HTMLElement>(
        home
          ? ".homepage .collection-section, .homepage .purpose, .homepage .featured, .homepage .bestsellers, .homepage .newsletter-band"
          : "main .about-story, main .about-values, main .about-promise, main .product-tabs, main .whats-next, main .account-shortcuts, main .catalogue-results .product-grid, main .faq-list, main .legal-content",
      ),
    ];
    if (!targets.length) return;
    const enabled = window.matchMedia(
      home
        ? "(prefers-reduced-motion: no-preference)"
        : "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        if (loading) return;
        loading = true;
        observer.disconnect();
        Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          home ? import("lenis") : Promise.resolve(null),
        ])
          .then(([{ gsap }, { ScrollTrigger }, lenisModule]) => {
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);
            const media = gsap.matchMedia();
            media.add(
              {
                motion: "(prefers-reduced-motion: no-preference)",
                desktop: "(min-width: 900px)",
                fine: "(pointer: fine)",
              },
              (context) => {
                const desktop = Boolean(context.conditions?.desktop);
                if (!context.conditions?.motion || (!home && !desktop)) return;
                let stopSmooth: (() => void) | undefined;
                if (
                  home &&
                  desktop &&
                  context.conditions?.fine &&
                  lenisModule
                ) {
                  const lenis = new lenisModule.default({
                    autoRaf: false,
                    lerp: 0.14,
                    smoothWheel: true,
                    syncTouch: false,
                    smoothKeyboard: true,
                    anchors: { offset: -104 },
                    stopInertiaOnNavigate: true,
                  });
                  const tick = (seconds: number) => lenis.raf(seconds * 1000);
                  lenis.on("scroll", ScrollTrigger.update);
                  gsap.ticker.add(tick);
                  gsap.ticker.lagSmoothing(0);
                  const syncDrawer = () =>
                    useUi.getState().drawer ? lenis.stop() : lenis.start();
                  const unsubscribe = useUi.subscribe(syncDrawer);
                  const settleForInteraction = () => {
                    if (lenis.isScrolling === "smooth" && !lenis.isStopped) {
                      lenis.stop();
                      lenis.start();
                    }
                  };
                  document.addEventListener("focusin", settleForInteraction);
                  document.addEventListener(
                    "pointerdown",
                    settleForInteraction,
                  );
                  syncDrawer();
                  stopSmooth = () => {
                    unsubscribe();
                    document.removeEventListener(
                      "focusin",
                      settleForInteraction,
                    );
                    document.removeEventListener(
                      "pointerdown",
                      settleForInteraction,
                    );
                    gsap.ticker.remove(tick);
                    lenis.destroy();
                    gsap.ticker.lagSmoothing(500, 33);
                  };
                }
                for (const target of targets) {
                  if (target.classList.contains("featured") && desktop) {
                    gsap.fromTo(
                      target.querySelector(".featured-art"),
                      { y: -12 },
                      {
                        y: 12,
                        ease: "none",
                        scrollTrigger: {
                          trigger: target,
                          start: "top bottom",
                          end: "bottom top",
                          scrub: 0.6,
                          invalidateOnRefresh: true,
                        },
                      },
                    );
                  }
                  const cards = target.querySelectorAll(
                    home
                      ? "[data-home-reveal], .collection-card, .product-card, .carousel-heading, .newsletter-form"
                      : ".product-card",
                  );
                  const content = cards.length ? [...cards] : [target];
                  content.forEach((item, index) =>
                    gsap.fromTo(
                      item,
                      {
                        y: home ? (desktop ? 24 : 12) : 16,
                        opacity: home ? 0.55 : 0.8,
                      },
                      {
                        y: 0,
                        opacity: 1,
                        duration: home ? (desktop ? 0.7 : 0.5) : 0.65,
                        ease: "power3.out",
                        delay: home ? Math.min(index, 4) * 0.05 : index * 0.06,
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                          trigger: home ? item : target,
                          start: "top 92%",
                          once: true,
                        },
                      },
                    ),
                  );
                }
                return () => stopSmooth?.();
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
      if (enabled.matches && !cleanup && !loading)
        targets.forEach((target) => observer.observe(target));
    };
    observe();
    enabled.addEventListener("change", observe);
    return () => {
      cancelled = true;
      enabled.removeEventListener("change", observe);
      observer.disconnect();
      cleanup?.();
    };
  }, [path]);
  return null;
}
