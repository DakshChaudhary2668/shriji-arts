"use client";
import Link from "next/link";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="empty-state container">
      <h1>A Small Interruption.</h1>
      <p>We couldn’t load this page. Your saved bag is still on this device.</p>
      <button className="button" onClick={() => reset()}>
        Try Again
      </button>
      <Link href="/shop" className="text-link">
        Return to the collection
      </Link>
    </div>
  );
}
