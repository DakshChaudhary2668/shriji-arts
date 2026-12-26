"use client";
import { commerceDemoEnabled } from "@/config/store";
import { ServiceAvailability } from "./service-availability";
import Link from "next/link";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { authService } from "@/lib/services";
export function AuthForm({
  mode,
}: {
  mode: "login" | "register" | "forgot-password";
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  if (!commerceDemoEnabled) return <ServiceAvailability kind="account" />;
  return (
    <div className="auth-page container">
      <section className="auth-panel">
        <p className="eyebrow">
          Welcome to Shriji Art
          <span />
        </p>
        <h1>
          {mode === "login" ? (
            <>
              A Place for
              <br />
              <em>Your Favourites</em>
            </>
          ) : mode === "register" ? (
            <>
              Join the
              <br />
              <em>Shriji Art Family</em>
            </>
          ) : (
            <>
              Let’s Get You
              <br />
              <em>Back In</em>
            </>
          )}
        </h1>
        <p>
          {mode === "forgot-password"
            ? "Enter the email address associated with your account."
            : "Your favourite pieces and meaningful finds, all in one place."}
        </p>
        <form
          className="form-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            const fields = Object.fromEntries(new FormData(e.currentTarget));
            const schema = z.object({
              email: z.email("Enter a valid email address."),
              ...(mode === "register"
                ? { name: z.string().trim().min(2, "Enter your full name.") }
                : {}),
              ...(mode !== "forgot-password"
                ? {
                    password: z
                      .string()
                      .min(8, "Use at least 8 characters for your password."),
                  }
                : {}),
            });
            const parsed = schema.safeParse(fields);
            if (!parsed.success) {
              setError(parsed.error.issues[0].message);
              return;
            }
            setBusy(true);
            try {
              await authService.requestAccess();
            } catch (e) {
              setError(
                e instanceof Error
                  ? e.message
                  : "Authentication is unavailable.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          {mode === "register" && (
            <label>
              Full Name
              <input
                name="name"
                required
                minLength={2}
                autoComplete="name"
                maxLength={100}
              />
            </label>
          )}
          <label>
            Email Address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
            />
          </label>
          {mode !== "forgot-password" && (
            <label>
              Password
              <div className="input-action">
                <input
                  name="password"
                  type={show ? "text" : "password"}
                  autoComplete={
                    mode === "register" ? "new-password" : "current-password"
                  }
                  minLength={8}
                  required
                />
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => setShow(!show)}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </label>
          )}
          {mode === "login" && (
            <Link href="/forgot-password" className="text-link">
              Forgot password?
            </Link>
          )}
          <button
            disabled={busy}
            aria-busy={busy}
            className="button full-width"
            type="submit"
          >
            {busy
              ? "Checking availability…"
              : mode === "login"
                ? "Sign In"
                : mode === "register"
                  ? "Create Account"
                  : "Request Reset Link"}
            <ArrowRight size={18} />
          </button>
          <p className="field-error" role="alert">
            {error}
          </p>
        </form>
        <p className="auth-alternative">
          {mode === "login" ? (
            <>
              New to Shriji Art? <Link href="/register">Create an account</Link>
            </>
          ) : (
            <Link href="/login">Return to sign in</Link>
          )}
        </p>
        <div className="auth-demo">
          <p>Authentication is pending backend integration.</p>
          <Link href="/account" className="text-link">
            Explore the local demo account
          </Link>
          <Link href="/checkout" className="text-link">
            Continue as a guest
          </Link>
        </div>
      </section>
      <div
        className="auth-art"
        role="img"
        aria-label="Ganesh sculpture in warm light"
      />
    </div>
  );
}
