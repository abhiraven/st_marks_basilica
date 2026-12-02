"use client";

import { withTracking } from "@/lib/tracking";

// Affiliate outbound link: always rel="sponsored noopener", opens in a new
// tab, carries a per-placement tracking tag, and fires a GA4 event
// (affiliate_click) so clicks can be compared by page, product and placement.
// Note: a click is not a booking — the event name says "click" on purpose.
export default function AffiliateLink({ href, placement, product, className, children, ...rest }) {
  const tracked = withTracking(href, placement);

  function handleClick() {
    try {
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "affiliate_click", {
          placement,
          product: product || "",
          page_path: window.location.pathname,
          link_domain: new URL(tracked, window.location.href).hostname,
        });
      }
    } catch {
      // Analytics must never block the visitor from reaching the booking page.
    }
  }

  return (
    <a
      href={tracked}
      target="_blank"
      rel="sponsored noopener"
      onClick={handleClick}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
