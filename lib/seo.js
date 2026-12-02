export const SITE_URL = "https://www.stmarksbasilicaentry.com";
export const SITE_NAME = "St Mark's Basilica Tickets";

// Default social-share image: self-hosted, branded 1200x630 (public/og-default.jpg).
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-default.jpg`,
  width: 1200,
  height: 630,
  alt: "St Mark's Basilica Tickets: independent booking guide",
};

// A child page's `openGraph` replaces the parent's entirely, so every page builds
// the full object (url, type, site name, image) through this helper.
export function buildSocialMeta({ title, description, path = "/", image, type = "website" }) {
  const ogImage = image
    ? { url: image.url || image, width: image.width || 1200, height: image.height || 630, alt: image.alt || title }
    : DEFAULT_OG_IMAGE;
  return {
    openGraph: { title, description, url: path, type, siteName: SITE_NAME, locale: "en_US", images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}

// Canonical + hreflang (English only today; add real translated URLs only when reviewed translations exist).
export function pageAlternates(path = "/") {
  return { canonical: path, languages: { en: path, "x-default": path } };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function stripHtml(html) {
  return String(html || "")
    .replace(/<\/(p|li|h[1-6]|div|tr)>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}
