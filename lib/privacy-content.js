import { sql, ensureSchema } from "@/lib/db";
import { deepMerge, savePageContent } from "@/lib/content-store";

// --- Legacy "sections" format -> HTML, used only to (a) build the default
// `policy` value below from the old default copy, and (b) transparently
// migrate any real content an admin already saved under the old shape the
// first time it's read after this change ships. New saves always go
// through the Tiptap editor (RichTextEditor) and are already HTML.
function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inlineLegacyMarkdown(text) {
  return escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

// Mirrors the parsing components/RichText.js used to do at render time for
// each section's body (blank-line paragraphs, "- " bullet blocks, "## "
// sub-headings, **bold** spans) -- so migrated HTML renders identically to
// what RichText was already producing from this same text.
function legacyBodyToHtml(body) {
  const blocks = String(body || "")
    .split("\n\n")
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      const isBulletBlock = lines.length > 0 && lines.every((l) => l.startsWith("- "));
      if (isBulletBlock) {
        return `<ul>${lines.map((l) => `<li>${inlineLegacyMarkdown(l.replace(/^-\s+/, ""))}</li>`).join("")}</ul>`;
      }
      if (block.startsWith("## ")) {
        return `<h3>${inlineLegacyMarkdown(block.replace(/^##\s+/, ""))}</h3>`;
      }
      return `<p>${inlineLegacyMarkdown(block)}</p>`;
    })
    .join("");
}

function legacySectionsToHtml(sections) {
  return sections
    .map((s, i) => `<h2>${i + 1}. ${escapeHtml(s.title || "")}</h2>${legacyBodyToHtml(s.body || "")}`)
    .join("");
}

// The site's original default copy, kept only to seed the default `policy`
// HTML below -- not part of the exported shape anymore.
const LEGACY_DEFAULT_SECTIONS = [
  {
    title: "Who We Are",
    body: "St Mark's Basilica Entry is an independent travel guide covering St Mark's Basilica ticket prices, guided tours, and visitor planning. We are not affiliated with the Procuratoria di San Marco, the Patriarchate of Venice, or any official ticketing authority for the Basilica.\n\nWe don't sell tickets ourselves. When you book through a link on this site, you're completing that purchase with one of our booking partners, and we may earn a commission at no extra cost to you.",
  },
  {
    title: "Information We Collect",
    body: "When you reach out to us directly, you may share:\n\n- Your name and email address\n- Anything else you choose to include in your message\n\nWe may also automatically collect some technical information whenever you visit this site, such as:\n\n- Your IP address and approximate location\n- Browser type and device information\n- Which pages you visit and how long you spend on them\n- The site that referred you here\n- The date and time of your visit",
  },
  {
    title: "Cookies & Similar Technologies",
    body: "This site may use cookies and similar technologies to remember your preferences, keep the site running smoothly, and, where relevant, support affiliate link tracking so our booking partners can credit purchases back to us. You can control or disable cookies through your browser settings, though some parts of the site may not work as intended if you do.",
  },
  {
    title: "Affiliate Links & Booking Partners",
    body: "Many of the ticket and tour links on this site are affiliate links, most commonly through GetYourGuide, and potentially other reputable booking platforms over time. If you click one of these links and make a purchase, we may earn a commission. This never changes the price you pay.\n\nOnce you leave our site to complete a booking, your information is handled by that booking partner under their own privacy policy, which we'd encourage you to review.",
  },
  {
    title: "How We Use Your Information",
    body: "We use the information we have to:\n\n- Respond to questions you send us\n- Keep this website running and secure\n- Understand which pages and content are useful to visitors\n- Track affiliate referrals and commissions with our booking partners\n- Meet our legal obligations",
  },
  {
    title: "Sharing Your Information",
    body: "We don't sell your personal information. We may share it with the service providers who help us run this site — for example, our hosting and booking partners — or when required to do so by law. Any affiliate partner you book through receives only what's needed to process and credit that booking.",
  },
  {
    title: "Data Security",
    body: "We take reasonable steps to protect the information we collect, but no method of storing or transmitting data over the internet is completely secure. We can't guarantee absolute security, so we'd encourage you to avoid sending sensitive personal details through the contact email on this site.",
  },
  {
    title: "Data Retention",
    body: "We keep information only for as long as it's genuinely useful — to respond to your inquiry, meet legal requirements, or maintain accurate records — and remove it once it's no longer needed for those purposes.",
  },
  {
    title: "Your Rights",
    body: "Depending on where you're located, you may have the right to access, correct, or delete the personal information we hold about you, object to or restrict how it's used, request a copy of it, or withdraw any consent you've given. To exercise any of these rights, contact us using the details below.",
  },
  {
    title: "Children's Privacy",
    body: "This website is intended for general travel planning and is not directed at children under 13. We don't knowingly collect personal information from children.",
  },
  {
    title: "International Visitors",
    body: "If you're visiting this site from outside Italy or the European Union, be aware that any information you share with us may be processed in a different country, which may have different data protection laws than where you live.",
  },
  {
    title: "Changes to This Policy",
    body: "We may update this Privacy Policy from time to time to reflect changes to the site or our practices. Any updates will be posted on this page along with a new effective date.",
  },
  {
    title: "Contact Us",
    body: "Questions about this Privacy Policy or how your information is handled? Reach us at hello@stmarksbasilicaentry.com.\n\nSt Mark's Basilica Entry is an independent guide and is not affiliated with, endorsed by, or operated by the Procuratoria di San Marco, the Patriarchate of Venice, or any official St Mark's Basilica ticketing authority. Some links on this site are affiliate links, and we may earn a commission from qualifying purchases at no extra cost to you.",
  },
];

export const DEFAULT_PRIVACY_CONTENT = {
  seo: {
    title: "Privacy Policy | St Mark's Basilica Entry",
    description:
      "How St Mark's Basilica Entry collects, uses, and protects your information, including our use of cookies and affiliate booking partners.",
    noIndex: false,
  },
  hero: {
    eyebrow: "LEGAL",
    title: "Privacy Policy",
    subtitle:
      "This page explains what information we collect when you visit this site, how we use it, and the choices you have.",
  },
  effectiveDate: "August 18, 2026",
  intro:
    "St Mark's Basilica Entry (\"we,\" \"our,\" or \"us\") respects your privacy. This Privacy Policy explains what information we collect, how we use it, and the choices you have when you visit this website. By using this site, you agree to the practices described below.",
  // Rich-text HTML from the admin's Tiptap editor (see RichTextEditor /
  // PrivacyContentForm), rendered directly on /privacy-policy. Replaced the
  // old numbered `sections` repeater -- see migrateLegacySections() below
  // for how any already-saved sections content is carried forward.
  policy: legacySectionsToHtml(LEGACY_DEFAULT_SECTIONS),
};

// If a row saved under the old `sections` array shape is read after this
// change ships (real admin-edited content, not just the coded default
// above), convert it to `policy` HTML on the fly so nothing an admin
// already published gets silently dropped. Runs at most once per row --
// once converted it's persisted back so later reads skip straight to the
// plain `policy` field.
function migrateLegacySections(raw) {
  const hasPolicy = typeof raw.policy === "string" && raw.policy.trim().length > 0;
  const legacySections = Array.isArray(raw.sections) ? raw.sections : null;
  if (hasPolicy || !legacySections || legacySections.length === 0) {
    return { content: raw, migrated: false };
  }
  const { sections: _sections, ...rest } = raw;
  return { content: { ...rest, policy: legacySectionsToHtml(legacySections) }, migrated: true };
}

export async function getPrivacyContent() {
  try {
    await ensureSchema();
    const rows = await sql`SELECT value FROM site_content WHERE key = 'privacy'`;
    const row = rows[0];
    if (!row) return DEFAULT_PRIVACY_CONTENT;

    const parsed = JSON.parse(row.value);
    const { content, migrated } = migrateLegacySections(parsed);
    const merged = deepMerge(DEFAULT_PRIVACY_CONTENT, content);

    if (migrated) {
      savePageContent("privacy", merged).catch((err) =>
        console.error("[getPrivacyContent] failed to persist migrated content:", err)
      );
    }

    return merged;
  } catch (err) {
    console.error("[getPrivacyContent] falling back to defaults due to:", err);
    return DEFAULT_PRIVACY_CONTENT;
  }
}

export async function savePrivacyContent(content) {
  return savePageContent("privacy", content);
}
