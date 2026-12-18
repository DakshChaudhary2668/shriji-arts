"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
export function SearchEvent({ query }: { query: string }) {
  useEffect(() => {
    if (query) track("Search", [], query);
  }, [query]);
  return null;
}
