"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const HIDDEN_WIDGET_PREFIXES = [
  "/dashboard",
  "/products",
  "/knowledge-base",
  "/widget-settings",
  "/api-keys",
  "/conversations",
  "/billing",
  "/profile",
  "/admin",
  "/maintenance",
];

export function WidgetLoader() {
  const pathname = usePathname() || "/";
  const shouldHide = HIDDEN_WIDGET_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  useEffect(() => {
    const host = document.getElementById("ai-shopping-widget-host");
    if (host) {
      host.style.display = shouldHide ? "none" : "block";
    }
  }, [shouldHide]);

  if (shouldHide) {
    return null;
  }

  return (
    <Script
      src={
        process.env.NEXT_PUBLIC_WIDGET_SCRIPT_URL ||
        "https://api.labtoai.com/widget.js"
      }
      data-api-key={
        process.env.NEXT_PUBLIC_WIDGET_API_KEY ||
        "aiw_live_02626d43ec0add07fb12343815623e278b99925eb64af8a9"
      }
      strategy="lazyOnload"
    />
  );
}
