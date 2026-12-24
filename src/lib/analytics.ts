export type CommerceEventName =
  | "ViewContent"
  | "Search"
  | "AddToWishlist"
  | "AddToCart"
  | "InitiateCheckout"
  | "AddPaymentInfo"
  | "Purchase";
export type CommerceEvent = {
  name: CommerceEventName;
  eventId: string;
  currency: "INR";
  value: number;
  items: { id: string; quantity: number; unitPrice: number }[];
  query?: string;
  attribution: Record<string, string>;
  timestamp: string;
};
type AnalyticsAdapter = (event: CommerceEvent) => void;
let adapter: AnalyticsAdapter | undefined;
export const setAnalyticsAdapter = (next: AnalyticsAdapter | undefined) => {
  adapter = next;
};
export const hasAnalyticsAdapter = () => Boolean(adapter);
export function setAnalyticsConsent(value: "granted" | "denied") {
  localStorage.setItem("shriji-consent", value);
  if (value === "granted") captureAttribution();
  else sessionStorage.removeItem("shriji-attribution");
  window.dispatchEvent(new Event("shriji-consent-change"));
}
export function captureAttribution() {
  if (typeof window === "undefined") return;
  if (!adapter) {
    sessionStorage.removeItem("shriji-attribution");
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const values: Record<string, string> = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
    "gclid",
  ]) {
    const value = params.get(key);
    if (value) values[key] = value.slice(0, 250);
  }
  if (
    Object.keys(values).length &&
    localStorage.getItem("shriji-consent") === "granted"
  )
    sessionStorage.setItem("shriji-attribution", JSON.stringify(values));
}
export function track(
  name: CommerceEventName,
  items: CommerceEvent["items"] = [],
  query?: string,
) {
  if (
    typeof window === "undefined" ||
    !adapter ||
    localStorage.getItem("shriji-consent") !== "granted" ||
    name === "Purchase"
  )
    return;
  // shortcut: no live analytics adapter in this phase; wire consented GA4/Meta here.
  let attribution: Record<string, string> = {};
  try {
    attribution = JSON.parse(
      sessionStorage.getItem("shriji-attribution") || "{}",
    );
  } catch {
    /* Corrupt attribution must not interrupt shopping. */
  }
  adapter?.({
    name,
    eventId: crypto.randomUUID(),
    currency: "INR",
    value: items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0) / 100,
    items,
    query,
    attribution,
    timestamp: new Date().toISOString(),
  });
}
