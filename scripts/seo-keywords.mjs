// Primary keywords (Dec 2026, from Search Console): st mark's basilica tickets, san marco basilica tickets, st mark's basilica tour
// Puts them in the homepage search title, description and H1 (site_content 'home'),
// and gives blog posts that competed with the homepage for the same keyword their own focus.
//   node scripts/seo-keywords.mjs           -> DRY RUN
//   node scripts/seo-keywords.mjs --apply   -> writes (backup first)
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

const HOME = {
  "seo": {
    "title": "St Mark's Basilica Tickets 2026 | San Marco Tours & Prices",
    "description": "Compare St Mark's Basilica (Basilica di San Marco) tickets and tours in Venice: skip-the-line entry, Pala d'Oro, terrace and guided tours."
  },
  "hero": {
    "title": "St Mark's Basilica (San Marco) Tickets & Tours, 2026"
  }
};
const POSTS = {
  "st-marks-basilica-ticket-options": {
    "seo_title": "St Mark's Basilica Ticket Prices 2026: Which Option to Book",
    "meta_description": "St Mark's Basilica ticket prices compared: standard entry, skip-the-line slots, Pala d'Oro, museum and terrace, and guided tours. Which one is worth it."
  }
};

console.log(APPLY ? "== APPLY ==" : "== DRY RUN (nothing written) ==");
const ops = [];
const backup = {};
const rows = await sql`SELECT value FROM site_content WHERE key = 'home'`;
if (rows[0]) {
  const home = JSON.parse(rows[0].value);
  backup.home = JSON.parse(rows[0].value);
  let changed = false;
  for (const [section, fields] of Object.entries(HOME)) {
    home[section] = home[section] || {};
    for (const [k, v] of Object.entries(fields)) {
      if (home[section][k] !== v) {
        console.log(`HOME ${section}.${k}\n   - ${String(home[section][k] ?? "(code default)").slice(0, 120)}\n   + ${v} (${v.length})`);
        home[section][k] = v;
        changed = true;
      }
    }
  }
  if (changed) ops.push(() => sql`UPDATE site_content SET value = ${JSON.stringify(home)}, updated_at = NOW() WHERE key = 'home'`);
} else {
  console.log("No saved homepage content yet: saving the keyword fields as the homepage content.");
  ops.push(() => sql`INSERT INTO site_content (key, value, updated_at) VALUES ('home', ${JSON.stringify(HOME)}, NOW())`);
}
// Some sites (e.g. Disneyland Paris) have no blog/posts table.
const posts = Object.keys(POSTS).length ? await sql`SELECT id, slug, seo_title, meta_description FROM posts` : [];
backup.posts = posts;
const bySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
for (const [slug, m] of Object.entries(POSTS)) {
  const p = bySlug[slug];
  if (!p) { console.log(`skip (post not found): ${slug}`); continue; }
  if (p.seo_title === m.seo_title && p.meta_description === m.meta_description) continue;
  console.log(`POST ${slug}\n   title: "${p.seo_title || "(default)"}" -> "${m.seo_title}" (${m.seo_title.length})`);
  ops.push(() => sql`UPDATE posts SET seo_title = ${m.seo_title}, meta_description = ${m.meta_description}, updated_at = NOW() WHERE id = ${p.id}`);
}
if (!ops.length) { console.log("Nothing to change."); process.exit(0); }
if (!APPLY) { console.log("\nRe-run with --apply to write."); process.exit(0); }
const file = path.join(here, `backup-seo-keywords-${Date.now()}.json`);
fs.writeFileSync(file, JSON.stringify(backup, null, 2));
for (const op of ops) await op();
console.log("Backup:", file, "\nDone. Run `npm run refresh` or save any page in Admin so the live site updates.");
