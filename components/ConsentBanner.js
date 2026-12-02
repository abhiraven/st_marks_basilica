"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "analytics-consent";

function update(granted) {
  // Queue the update even if gtag.js has not loaded yet; it is applied in order.
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
}

// Analytics starts denied (see app/layout.js). This banner lets visitors
// allow or decline it; the choice is remembered in this browser.
export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (saved !== "granted" && saved !== "denied") setShow(true);
  }, []);

  function choose(granted) {
    try { localStorage.setItem(KEY, granted ? "granted" : "denied"); } catch {}
    update(granted);
    setShow(false);
  }

  if (!show) return null;
  return (
    <div role="region" aria-label="Analytics consent" className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-neutral-900">
          We use analytics cookies to see which pages are useful. Allow them?{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2">Privacy policy</Link>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose(false)} className="rounded-full border border-neutral-400 px-4 py-2 text-sm font-semibold text-neutral-900">Decline</button>
          <button type="button" onClick={() => choose(true)} className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white">Allow</button>
        </div>
      </div>
    </div>
  );
}
