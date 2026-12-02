// Per-placement tracking for affiliate (GetYourGuide) links.
//
// Brief 5.9: every booking placement (hero, each card, sticky bar, bottom
// CTA, each blog post) should carry its own tracking value so conversions can
// be attributed. GetYourGuide's `cmp` parameter is the campaign tag, so the
// placement is appended to whatever `cmp` the saved link already has, and
// every other existing parameter (partner_id, utm_medium, ...) is left
// untouched. Non-GetYourGuide and relative links are returned unchanged.
//
// NOTE: confirm in the GetYourGuide partner dashboard that custom `cmp`
// values are reported (see brief 10.6) before relying on the numbers.
const SAFE = /[^a-z0-9_-]+/gi;

export function withTracking(url, placement) {
  const raw = String(url || "").trim();
  if (!raw || !placement) return raw;
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return raw; // relative / malformed: leave exactly as saved
  }
  if (!/(^|\.)getyourguide\.[a-z.]+$/i.test(parsed.hostname)) return raw;

  const tag = String(placement).replace(SAFE, "-").replace(/^-+|-+$/g, "").toLowerCase();
  if (!tag) return raw;

  const existing = parsed.searchParams.get("cmp");
  const next = existing ? (existing.endsWith(`-${tag}`) ? existing : `${existing}-${tag}`) : `site-${tag}`;
  parsed.searchParams.set("cmp", next);
  return parsed.toString();
}
