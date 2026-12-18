"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution } from "@/lib/analytics";
export function Runtime() {
  const [consent, setConsent] = useState<string | null>("pending");
  const path = usePathname();
  useEffect(() => {
    const timer = setTimeout(
      () => setConsent(localStorage.getItem("shriji-consent")),
      0,
    );
    captureAttribution();
    return () => clearTimeout(timer);
  }, [path]);
  function choose(value: string) {
    localStorage.setItem("shriji-consent", value);
    setConsent(value);
    if (value === "granted") captureAttribution();
    else sessionStorage.removeItem("shriji-attribution");
  }
  return consent === null ? (
    <aside className="consent-banner" aria-label="Analytics preferences">
      <p>
        We use local storage for your bag and wishlist. Optional analytics help
        us understand visits.
      </p>
      <div>
        <button
          onClick={() => choose("denied")}
          className="button button--secondary"
        >
          Essential only
        </button>
        <button onClick={() => choose("granted")} className="button">
          Allow analytics
        </button>
      </div>
    </aside>
  ) : null;
}
