"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution } from "@/lib/analytics";
export function Runtime() {
  const path = usePathname();
  useEffect(() => {
    captureAttribution();
  }, [path]);
  // No optional provider is configured, so this preview needs no analytics prompt.
  return null;
}
