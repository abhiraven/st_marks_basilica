// SEO round 3 (Dec 2026), from Search Console data:
//  - rewrites the search title + description of pages that get impressions but few clicks
//  - adds new posts (saved as DRAFTS) for searches the site already appears for but has no page about
//  - optional content notes (NOTES)
//   node scripts/seo-round3.mjs           -> DRY RUN
//   node scripts/seo-round3.mjs --apply   -> writes (backup first)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { neon } from "@neondatabase/serverless";

const here = path.dirname(fileURLToPath(import.meta.url));
const APPLY = process.argv.includes("--apply");
const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (!(k in process.env)) process.env[k] = v;
  }
}
if (!process.env.DATABASE_URL) { console.error("DATABASE_URL is not set (.env.local)."); process.exit(1); }
const sql = neon(process.env.DATABASE_URL);

const META = {
  "st-marks-basilica-ticket-options": {
    "seo_title": "St Mark's Basilica Tickets 2026: Prices & Which to Book",
    "meta_description": "Every St Mark's Basilica ticket compared: standard entry, skip-the-line slots, Pala d'Oro, museum and terrace, and guided tours. Prices and booking tips."
  },
  "is-st-marks-basilica-guided-tour-worth-it": {
    "seo_title": "Is a St Mark's Basilica Guided Tour Worth It? (2026)",
    "meta_description": "Should you book a guided tour of St Mark's Basilica or go alone? What a guide adds, how long tours last, what they cost and who they suit best."
  },
  "st-marks-basilica-entry-guide": {
    "seo_title": "St Mark's Basilica Entry Guide: Rules, Bags & Timing",
    "meta_description": "How entry works at St Mark's Basilica: dress code, bag rules, timed slots, opening hours and the quickest way in. Read before you queue."
  }
};
const NEW_POSTS = [
  {
    "slug": "is-pala-doro-worth-it",
    "title": "Is the Pala d'Oro Worth It? Plus the Museum and Horse Terrace",
    "category": "Travel Tips",
    "seo_title": "Is the Pala d'Oro Worth It? Museum & Loggia Guide",
    "meta_description": "Is the Pala d'Oro in St Mark's Basilica worth the extra ticket? What you see, how long it takes, and whether to add the museum and horse terrace.",
    "excerpt": "What the Pala d'Oro, the museum and the Loggia dei Cavalli add to a St Mark's Basilica visit.",
    "content": "<p>Inside St Mark's Basilica you can pay a small extra fee for three add-ons: the Pala d'Oro, the museum and the Loggia dei Cavalli terrace. Are they worth it? Here is a short answer for each.</p>\n<h2>Quick Answer</h2>\n<p><strong>Yes, for most visitors.</strong> The Pala d'Oro takes about 10 minutes and is the richest object in the basilica. The museum and terrace take 30 to 45 minutes and give you the best view over St Mark's Square. If you only have time for one, choose the <strong>museum and terrace</strong>.</p>\n<h2>What Is the Pala d'Oro?</h2>\n<p>The Pala d'Oro is the golden altarpiece behind the high altar. It is covered in Byzantine enamels and close to 2,000 gemstones, including pearls, garnets and emeralds. You see it up close from behind the altar, which you cannot reach with a standard ticket.</p>\n<h2>Is the Pala d'Oro Worth It?</h2>\n<ul>\n<li><strong>Worth it if</strong> you like art, gold work or Byzantine history.</li>\n<li><strong>Skip it if</strong> you are short on time or visiting with young children.</li>\n</ul>\n<h2>What Is in the Museum and Loggia?</h2>\n<p>The museum, up a steep staircase, holds the <strong>original bronze horses</strong> of St Mark's. The copies stand outside on the <strong>Loggia dei Cavalli</strong>, the terrace above the main door. From there you look straight down over St Mark's Square and across to the Doge's Palace.</p>\n<h2>Is the Museum and Terrace Worth It?</h2>\n<p>Yes. It is the best-value add-on: the bronze horses are a highlight of Venice, and the terrace view is one of the best photo spots in the city. Allow 30 to 45 minutes.</p>\n<h2>How to Add Them</h2>\n<p>You buy the add-ons inside the basilica, or choose a ticket or tour that includes them. Some guided tours also include the terrace. Compare the options in our <a href=\"https://www.stmarksbasilicaentry.com/blog/st-marks-basilica-ticket-options\">St Mark's Basilica ticket guide</a>.</p>\n<h2>Tips</h2>\n<ul>\n<li>Large bags are not allowed inside; use the nearby left-luggage point.</li>\n<li>Shoulders and knees must be covered.</li>\n<li>The museum staircase is steep and has no lift.</li>\n</ul>\n<p><a href=\"https://www.stmarksbasilicaentry.com/#tours\">Compare St Mark's Basilica tickets and tours</a>.</p>"
  }
];
const NOTES = [];

const words = (h) => String(h || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const all = await sql`SELECT * FROM posts`;
const bySlug = Object.fromEntries(all.map((p) => [p.slug, p]));
console.log(APPLY ? "== APPLY ==" : "== DRY RUN (nothing written) ==");
const ops = [];
for (const [slug, m] of Object.entries(META)) {
  const p = bySlug[slug];
  if (!p) { console.log(`skip (not found): ${slug}`); continue; }
  console.log(`TITLE/META ${slug}\n   title: "${p.seo_title || "(default)"}" -> "${m.seo_title}" (${m.seo_title.length})\n   meta: ${m.meta_description.length} chars`);
  ops.push(() => sql`UPDATE posts SET seo_title = ${m.seo_title}, meta_description = ${m.meta_description}, updated_at = NOW() WHERE slug = ${slug}`);
}
for (const n of NEW_POSTS) {
  if (bySlug[n.slug]) { console.log(`skip (already exists): ${n.slug}`); continue; }
  console.log(`NEW POST (draft) ${n.slug} (${words(n.content)} words) "${n.seo_title}" (${n.seo_title.length})`);
  ops.push(() => sql`INSERT INTO posts (title, slug, excerpt, content, category, published, seo_title, meta_description, created_at, updated_at)
    VALUES (${n.title}, ${n.slug}, ${n.excerpt}, ${n.content}, ${n.category}, 0, ${n.seo_title}, ${n.meta_description}, NOW(), NOW())`);
}
for (const note of NOTES) {
  for (const slug of note.slugs) {
    const p = bySlug[slug];
    if (!p) { console.log(`skip note (not found): ${slug}`); continue; }
    if (String(p.content).includes(note.marker)) { console.log(`note already present: ${slug}`); continue; }
    console.log(`NOTE ${slug}: ${note.marker}`);
    const html = note.html + "\n" + p.content;
    ops.push(() => sql`UPDATE posts SET content = ${html}, updated_at = NOW() WHERE slug = ${slug}`);
  }
}
if (!ops.length) { console.log("Nothing to change."); process.exit(0); }
if (!APPLY) { console.log("\nRe-run with --apply to write."); process.exit(0); }
const file = path.join(here, `backup-seo-round3-${Date.now()}.json`);
fs.writeFileSync(file, JSON.stringify(all, null, 2));
for (const op of ops) await op();
console.log("Backup:", file, "\nDone. Save any page in Admin so the live site refreshes, then publish the drafts from Admin → Posts.");
