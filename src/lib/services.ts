import type { CartLine, DemoOrder } from "@/types/commerce";
import { resolveLines, subtotalOf } from "./commerce";
import { shippingSchema, type ShippingValues } from "./validation";
export const checkoutService = {
  async createDemoOrder(
    lines: CartLine[],
    shipping: ShippingValues,
  ): Promise<DemoOrder> {
    shippingSchema.parse(shipping);
    const items = resolveLines(lines);
    if (!items.length || items.length !== lines.length)
      throw new Error(
        "Your cart has changed. Please review it before continuing.",
      );
    await new Promise((resolve) => setTimeout(resolve, 450));
    const subtotal = subtotalOf(lines);
    return {
      id: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      items,
      subtotal,
      total: subtotal,
      shipping: 0,
      mode: "demo",
      status: "Demo placed",
    };
  },
};
export const authService = {
  async requestAccess(): Promise<never> {
    throw new Error(
      "Account authentication is not connected yet. You can explore the demo account or check out as a guest.",
    );
  },
};
