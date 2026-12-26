export const commerceDemoEnabled =
  process.env.NEXT_PUBLIC_COMMERCE_DEMO === "true";

// Owner approved these four public labels from the supplied reference on 26 Dec 2026.
export const purchasePromises = [
  { label: "Cash on Delivery", href: "/shipping-policy", icon: "payment" },
  { label: "7-day easy returns", href: "/returns-policy", icon: "returns" },
  { label: "Free Delivery", href: "/shipping-policy", icon: "delivery" },
] as const;
export const deliveryPromise = "Get it delivered in 4–7 days";
