import test from "node:test";
import assert from "node:assert/strict";
import {
  setAnalyticsAdapter,
  track,
  captureAttribution,
  setAnalyticsConsent,
  type CommerceEvent,
} from "../src/lib/analytics";

test("analytics needs consent, carries deduplication ids, and blocks demo Purchase", () => {
  const descriptors = new Map(
    ["window", "localStorage", "sessionStorage"].map((key) => [
      key,
      Object.getOwnPropertyDescriptor(globalThis, key),
    ]),
  );
  const values = new Map([["shriji-consent", "denied"]]);
  const storage = { getItem: (key: string) => values.get(key) ?? null };
  const events: CommerceEvent[] = [];
  try {
    Object.defineProperty(globalThis, "window", {
      value: {},
      configurable: true,
    });
    Object.defineProperty(globalThis, "localStorage", {
      value: storage,
      configurable: true,
    });
    Object.defineProperty(globalThis, "sessionStorage", {
      value: { getItem: () => null },
      configurable: true,
    });
    setAnalyticsAdapter((event) => events.push(event));
    const items = [{ id: "3871", quantity: 2, unitPrice: 49900 }];
    track("AddToCart", items);
    assert.equal(events.length, 0);
    values.set("shriji-consent", "granted");
    track("AddToCart", items);
    assert.equal(events.length, 1);
    assert.equal(events[0].value, 998);
    assert.equal(events[0].currency, "INR");
    assert.ok(events[0].eventId);
    track("Purchase", items);
    assert.equal(events.length, 1);
  } finally {
    setAnalyticsAdapter(undefined);
    for (const [key, descriptor] of descriptors) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});

test("without a provider there is no optional attribution, even with old consent", () => {
  const descriptors = new Map(
    ["window", "localStorage", "sessionStorage"].map((key) => [
      key,
      Object.getOwnPropertyDescriptor(globalThis, key),
    ]),
  );
  const local = new Map([["shriji-consent", "granted"]]);
  const session = new Map([["shriji-attribution", '{"utm_source":"old"}']]);
  const storage = (values: Map<string, string>) => ({
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  });
  try {
    Object.defineProperty(globalThis, "window", {
      value: {
        location: { search: "?utm_source=qa" },
        dispatchEvent: () => {},
      },
      configurable: true,
    });
    Object.defineProperty(globalThis, "localStorage", {
      value: storage(local),
      configurable: true,
    });
    Object.defineProperty(globalThis, "sessionStorage", {
      value: storage(session),
      configurable: true,
    });
    setAnalyticsAdapter(undefined);
    captureAttribution();
    assert.equal(session.has("shriji-attribution"), false);
    setAnalyticsConsent("granted");
    assert.equal(session.has("shriji-attribution"), false);
    const events: CommerceEvent[] = [];
    setAnalyticsAdapter((event) => events.push(event));
    setAnalyticsConsent("denied");
    track("ViewContent");
    assert.equal(events.length, 0);
    setAnalyticsConsent("granted");
    assert.equal(
      JSON.parse(session.get("shriji-attribution")!).utm_source,
      "qa",
    );
    setAnalyticsConsent("denied");
    assert.equal(session.has("shriji-attribution"), false);
  } finally {
    setAnalyticsAdapter(undefined);
    for (const [key, descriptor] of descriptors) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});
