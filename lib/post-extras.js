// Post helpers: heading ids + table of contents, and FAQ extraction for FAQPage markup.
const strip = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
const slugify = (s) => strip(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "section";

// Gives every <h2> an id (keeps existing ids) and returns the list for a table of contents.
export function addHeadingIds(html) {
  const used = new Set();
  const toc = [];
  const out = String(html || "").replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (m, attrs = "", inner) => {
    const text = strip(inner);
    if (!text || /planning guides/i.test(text)) return m;
    let id = (attrs.match(/\sid=["']([^"']+)["']/i) || [])[1];
    if (!id) {
      id = slugify(text);
      let n = 2;
      while (used.has(id)) id = `${slugify(text)}-${n++}`;
    }
    used.add(id);
    toc.push({ id, text });
    return /\sid=/i.test(attrs) ? m : `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });
  return { html: out, toc };
}

// Question headings (h2/h3 ending in "?") followed by paragraph answers.
export function extractFaq(html, max = 8) {
  const items = [];
  const re = /<(h2|h3)[^>]*>([\s\S]*?)<\/\1>([\s\S]*?)(?=<h[23][\s>]|$)/gi;
  let m;
  while ((m = re.exec(String(html || ""))) && items.length < max) {
    const q = strip(m[2]);
    if (!q.endsWith("?")) continue;
    const paras = [...m[3].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((p) => strip(p[1])).filter(Boolean);
    const a = paras.slice(0, 2).join(" ");
    if (a.length >= 40) items.push({ q, a: a.slice(0, 600) });
  }
  return items;
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
