"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Truck,
} from "lucide-react";
import { shippingSchema, type ShippingValues } from "@/lib/validation";
import { checkoutService } from "@/lib/services";
import { useCommerce } from "@/stores/commerce";
import { resolveLines } from "@/lib/commerce";
import { track } from "@/lib/analytics";
import { OrderSummary } from "./cart";
import { EmptyState } from "./ui";
const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];
export function Checkout() {
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState<ShippingValues | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [save, setSave] = useState(false);
  const previousStep = useRef(step);
  const cart = useCommerce((s) => s.cart);
  const hydrated = useCommerce((s) => s.hydrated);
  const saveOrder = useCommerce((s) => s.saveOrder);
  const saveAddress = useCommerce((s) => s.saveAddress);
  const addresses = useCommerce((s) => s.addresses);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ShippingValues>({
    resolver: zodResolver(shippingSchema),
    defaultValues: { state: "" },
  });
  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      document.getElementById("checkout-step-heading")?.focus();
    }
  }, [step]);
  useEffect(() => {
    if (hydrated && cart.length)
      track(
        "InitiateCheckout",
        resolveLines(cart).map((i) => ({
          id: i.productId,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
        })),
      );
  }, [hydrated, cart]);
  function nextShipping(values: ShippingValues) {
    setShipping(values);
    setStep(1);
  }
  async function submit() {
    if (!shipping) return;
    setBusy(true);
    setError("");
    try {
      const order = await checkoutService.createDemoOrder(cart, shipping);
      saveOrder(order);
      if (save) {
        const { email, ...address } = shipping;
        void email;
        saveAddress({ ...address, id: crypto.randomUUID() });
      }
      router.push(`/order/success?reference=${order.id}`);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "We could not create the demo order. Please try again.",
      );
      setBusy(false);
    }
  }
  if (!hydrated)
    return <div className="skeleton-loader" aria-label="Loading checkout" />;
  if (!resolveLines(cart).length)
    return (
      <EmptyState
        title="Your journey begins with a piece."
        description="Add something to your bag before checking out."
      />
    );
  return (
    <>
      <div className="checkout-stepper" aria-label="Checkout progress">
        {["Shipping", "Payment", "Review"].map((s, i) => (
          <div
            className={step >= i ? "active" : ""}
            key={s}
            aria-current={step === i ? "step" : undefined}
          >
            <span>{step > i ? <Check size={18} /> : i + 1}</span>
            {s}
          </div>
        ))}
      </div>
      <p className="demo-notice">
        <ShieldCheck size={19} />
        Preview checkout: no real order, payment or delivery is created. Use
        sample contact details.
      </p>
      <div className="checkout-layout">
        <div>
          <section className="panel checkout-form">
            <h2 id="checkout-step-heading" tabIndex={-1}>
              {
                ["Shipping Address", "Payment Method", "Review Your Order"][
                  step
                ]
              }
            </h2>
            <form
              id="shipping-form"
              hidden={step !== 0}
              onSubmit={handleSubmit(nextShipping)}
              noValidate
            >
              {!!addresses.length && (
                <label className="saved-address-picker">
                  Use a saved demo address
                  <select
                    defaultValue=""
                    onChange={(event) => {
                      const address = addresses.find(
                        (item) => item.id === event.target.value,
                      );
                      if (address) {
                        const { id, ...fields } = address;
                        void id;
                        reset({ ...fields, email: getValues("email") });
                      }
                    }}
                  >
                    <option value="" disabled>
                      Choose an address saved on this device
                    </option>
                    {addresses.map((address) => (
                      <option key={address.id} value={address.id}>
                        {address.name} — {address.city}, {address.pincode}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <div className="form-grid">
                {(
                  [
                    "name",
                    "phone",
                    "email",
                    "pincode",
                    "city",
                    "state",
                    "address",
                  ] as const
                ).map((key) => (
                  <div
                    className={`field ${key === "name" ? "field--wide" : ""}`}
                    key={key}
                  >
                    <label htmlFor={`checkout-${key}`}>
                      {
                        {
                          name: "Full Name",
                          phone: "Mobile Number",
                          email: "Email Address",
                          pincode: "Pincode",
                          city: "City",
                          state: "State / Union Territory",
                          address: "Address",
                        }[key]
                      }{" "}
                      <span aria-hidden="true">*</span>
                    </label>
                    {key === "state" ? (
                      <select
                        id={`checkout-${key}`}
                        {...register(key)}
                        aria-invalid={!!errors[key]}
                        aria-describedby={`error-${key}`}
                      >
                        <option value="">Select your state</option>
                        {states.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={`checkout-${key}`}
                        {...register(key)}
                        type={
                          key === "email"
                            ? "email"
                            : key === "phone"
                              ? "tel"
                              : "text"
                        }
                        inputMode={key === "pincode" ? "numeric" : undefined}
                        maxLength={
                          key === "phone"
                            ? 10
                            : key === "pincode"
                              ? 6
                              : undefined
                        }
                        autoComplete={
                          (
                            {
                              name: "name",
                              phone: "tel-national",
                              email: "email",
                              pincode: "postal-code",
                              city: "address-level2",
                              address: "street-address",
                            } as Record<string, string>
                          )[key]
                        }
                        aria-invalid={!!errors[key]}
                        aria-describedby={`error-${key}`}
                      />
                    )}
                    <p
                      className="field-error"
                      id={`error-${key}`}
                      role={errors[key] ? "alert" : undefined}
                    >
                      {errors[key]?.message}
                    </p>
                  </div>
                ))}
              </div>
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={save}
                  onChange={(e) => setSave(e.target.checked)}
                />
                Save this demo address on this device
              </label>
              <div className="delivery-options">
                <h3>Delivery Options</h3>
                <label>
                  <input type="radio" checked readOnly name="delivery" />
                  <span>
                    <strong>Standard delivery preview</strong>
                    <small>
                      Actual serviceability, rates and timeline are confirmed at
                      launch.
                    </small>
                  </span>
                  <Truck size={24} />
                </label>
              </div>
              <button className="button full-width" type="submit">
                Proceed to Payment
                <ArrowRight size={18} />
              </button>
            </form>
            {step === 1 && (
              <div className="payment-options">
                <p>No card or UPI details are collected here.</p>
                <label>
                  <input type="radio" checked readOnly name="payment" />
                  <CreditCard size={28} />
                  <span>
                    <strong>Mock payment</strong>
                    <small>Demonstrates the checkout journey. No charge.</small>
                  </span>
                </label>
                <p className="muted">
                  Razorpay will securely handle payment methods after backend
                  integration.
                </p>
                <button
                  className="button full-width"
                  onClick={() => {
                    track(
                      "AddPaymentInfo",
                      resolveLines(cart).map((i) => ({
                        id: i.productId,
                        quantity: i.quantity,
                        unitPrice: i.unitPrice,
                      })),
                    );
                    setStep(2);
                  }}
                >
                  Review Order
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
            {step === 2 && shipping && (
              <div className="checkout-review">
                <h3>Deliver to</h3>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setStep(0)}
                  disabled={busy}
                >
                  Edit shipping details
                </button>
                <p>
                  {shipping.name}
                  <br />
                  {shipping.address}
                  <br />
                  {shipping.city}, {shipping.state} {shipping.pincode}
                </p>
                <p>
                  {shipping.email}
                  <br />
                  +91 {shipping.phone}
                </p>
                <hr />
                <p>
                  <strong>Payment:</strong> Mock payment, no charge
                </p>
                <p className="muted">
                  Demo shipping is excluded from the product total. Live pricing
                  and delivery must be validated server-side.
                </p>
                <button
                  className="button full-width"
                  aria-busy={busy}
                  disabled={busy}
                  onClick={submit}
                >
                  {busy ? "Creating demo order…" : "Place Demo Order"}
                  <ShieldCheck size={18} />
                </button>
              </div>
            )}
            {step > 0 && (
              <button
                className="back-button"
                disabled={busy}
                onClick={() => setStep((s) => s - 1)}
              >
                <ArrowLeft size={17} />
                Back to {step === 1 ? "shipping" : "payment"}
              </button>
            )}
            <p className="field-error" role="alert">
              {error}
            </p>
          </section>
        </div>
        <OrderSummary cart={cart} showItems>
          <Link className="text-link" href="/cart">
            Edit your bag
          </Link>
        </OrderSummary>
      </div>
    </>
  );
}
