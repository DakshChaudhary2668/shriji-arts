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
          "Your email app will open with a request for Shriji Art updates. Review and send it there.",
        );
        const email = String(new FormData(e.currentTarget).get("email") || "");
        window.location.assign(
          `mailto:shrijiart108@gmail.com?subject=${encodeURIComponent("Request Shriji Art updates")}&body=${encodeURIComponent(`Please contact me about Shriji Art updates.\nEmail: ${email}`)}`,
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
          placeholder="Email for an updates enquiry"
          required
          aria-describedby={
            footer ? "footer-newsletter-status" : "newsletter-status"
          }
        />
        <button
          aria-label="Prepare email to request Shriji Art updates"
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
        {message || "Opens your email app. Send your request there."}
      </p>
    </form>
  );
}
