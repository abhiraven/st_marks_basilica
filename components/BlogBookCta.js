import { normalizeExternalUrl } from "@/lib/url";
import AffiliateLink from "@/components/AffiliateLink";

// Compact booking box shown inside blog posts (after the intro and at the end).
// Uses the same tours, partner prices and tracked affiliate links as the homepage,
// so prices are never typed into articles. Shows up to 2 tours.
export default function BlogBookCta({ tours = [], placement = "blog-inline", title = "Ready to book? Compare current options" }) {
  const items = (Array.isArray(tours) ? tours : []).filter((t) => t?.url && t?.price).slice(0, 2);
  if (!items.length) return null;
  return (
    <aside className="not-prose my-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5" aria-label="Booking options">
      <p className="font-display text-base font-bold text-neutral-900">{title}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((t) => (
          <div key={t.id || t.title} className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-3">
            <p className="text-sm font-semibold leading-snug text-neutral-900">{t.title}</p>
            <div className="mt-3 flex items-end justify-between gap-2">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-700">Partner price from</div>
                <div className="font-display text-xl font-bold text-neutral-900">{t.price}</div>
              </div>
              <AffiliateLink
                href={normalizeExternalUrl(t.url)}
                placement={placement}
                product={t.id}
                className="inline-flex items-center rounded-lg bg-royal-gold px-4 py-2 text-sm font-bold text-neutral-900 shadow hover:bg-royal-gold/90 transition"
              >
                Check availability
              </AffiliateLink>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-neutral-700">Prices are set by our booking partner and can change. Affiliate links: we may earn a commission at no extra cost to you.</p>
    </aside>
  );
}
