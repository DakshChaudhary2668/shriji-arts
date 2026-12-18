"use client";
import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
export function Newsletter({ footer = false }: { footer?: boolean }) {
  const [message, setMessage] = useState("");
  return (
    <form
      className={`newsletter-form ${footer ? "newsletter-form--footer" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        setMessage(
          "Subscriptions are not connected yet. Please email shrijiart108@gmail.com to stay in touch.",
        );
      }}
    >
      <label
        className="visually-hidden"
        htmlFor={footer ? "footer-email" : "newsletter-email"}
      >
        Your email address
      </label>
      <div className="newsletter-input">
        <Mail size={18} aria-hidden="true" />
        <input
          id={footer ? "footer-email" : "newsletter-email"}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          required
          aria-describedby={
            footer ? "footer-newsletter-status" : "newsletter-status"
          }
        />
        <button
          aria-label="Subscribe to Shriji Art updates"
          className="icon-button"
          type="submit"
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <p
        className="form-status"
        id={footer ? "footer-newsletter-status" : "newsletter-status"}
        role="status"
      >
        {message}
      </p>
    </form>
  );
}
