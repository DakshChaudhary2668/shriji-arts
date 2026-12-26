"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { bulkEnquirySchema, type BulkEnquiryValues } from "@/lib/validation";

export function BulkEnquiry() {
  const [prepared, setPrepared] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BulkEnquiryValues>({ resolver: zodResolver(bulkEnquirySchema) });

  function prepare(values: BulkEnquiryValues) {
    const body = `Name: ${values.name}\nReply to: ${values.email}\nEstimated quantity: ${values.quantity}\n\n${values.message}`;
    window.location.assign(
      `mailto:shrijiart108@gmail.com?subject=${encodeURIComponent("Bulk / custom order enquiry")}&body=${encodeURIComponent(body)}`,
    );
    setPrepared(true);
  }

  return (
    <form
      id="bulk-enquiry"
      tabIndex={-1}
      aria-labelledby="bulk-enquiry-title"
      className="form-stack bulk-form"
      onSubmit={handleSubmit(prepare)}
      noValidate
    >
      <h2 id="bulk-enquiry-title">Tell us what you have in mind</h2>
      <p id="bulk-form-help">
        Share your preferred pieces, quantity and occasion. We’ll help you
        explore the possibilities.
      </p>
      <div className="bulk-form-row">
        <div className="field">
          <label htmlFor="bulk-name">Your name</label>
          <input
            id="bulk-name"
            autoComplete="name"
            maxLength={100}
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "bulk-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="bulk-name-error" className="field-error">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="bulk-email">Email address</label>
          <input
            id="bulk-email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "bulk-email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="bulk-email-error" className="field-error">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="bulk-quantity">Estimated quantity</label>
        <input
          id="bulk-quantity"
          inputMode="numeric"
          maxLength={6}
          required
          aria-invalid={!!errors.quantity}
          aria-describedby={
            errors.quantity ? "bulk-quantity-error" : "bulk-quantity-help"
          }
          {...register("quantity")}
        />
        <p id="bulk-quantity-help" className="muted">
          An enquiry quantity, not a stock or availability confirmation.
        </p>
        {errors.quantity && (
          <p id="bulk-quantity-error" className="field-error">
            {errors.quantity.message}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="bulk-message">Pieces and customization</label>
        <textarea
          id="bulk-message"
          rows={5}
          maxLength={3000}
          required
          placeholder="Product names or references, customization requests, delivery location and your preferred date."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "bulk-message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="bulk-message-error" className="field-error">
            {errors.message.message}
          </p>
        )}
      </div>
      <button
        className="button"
        type="submit"
        disabled={isSubmitting}
        aria-describedby="bulk-form-help"
      >
        <Mail size={18} aria-hidden="true" /> Prepare enquiry email
      </button>
      <p className="muted">
        Opens a draft in your email app for you to review and send.
      </p>
      <p role="status" className="form-status">
        {prepared
          ? "Email draft requested. Review and send it in your email app. If no app opens, email shrijiart108@gmail.com directly."
          : "Pricing, available configurations and delivery will be confirmed by the team."}
      </p>
    </form>
  );
}
