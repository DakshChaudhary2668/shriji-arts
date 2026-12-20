"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, setAnalyticsConsent } from "@/lib/analytics";
export function Runtime() {
  const [consent, setConsent] = useState<string | null>("pending");
  const path = usePathname();
  useEffect(() => {
    const sync = () => setConsent(localStorage.getItem("shriji-consent"));
    const timer = setTimeout(sync, 0);
    window.addEventListener("shriji-consent-change", sync);
    window.addEventListener("storage", sync);
    captureAttribution();
    return () => {
      clearTimeout(timer);
      window.removeEventListener("shriji-consent-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, [path]);
  return consent === null ? (
    <aside className="consent-banner" aria-label="Analytics preferences">
      <p>
        We use local storage for your bag and wishlist. Optional analytics help
        us understand visits.
      </p>
      <div>
        <button
          onClick={() => setAnalyticsConsent("denied")}
          className="button button--secondary"
        >
          Essential only
        </button>
        <button
          onClick={() => setAnalyticsConsent("granted")}
          className="button"
        >
          Allow analytics
        </button>
      </div>
    </aside>
  ) : null;
}
