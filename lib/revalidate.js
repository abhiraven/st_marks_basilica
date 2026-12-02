import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { SITE_URL } from "@/lib/seo";

// Wraps an admin write handler (POST/PUT/PATCH/DELETE) so that, after a
// successful response, the whole site's cached pages and cached DB reads are
// purged. Public pages are cached (ISR) to keep the Neon database asleep
// between edits; this is what makes admin edits still show up instantly.
//
// Purging alone has a side effect: the NEXT visitor (or a PageSpeed/Googlebot
// request) triggers the re-render, which also has to wake the sleeping database.
// That first request is slow and can score badly. So after purging we "warm" the
// pages ourselves: request them once so they are rebuilt and cached before any
// real visitor arrives. Visitors always get a ready, fast page.
const WARM_BUDGET_MS = 8000; // never keep the admin waiting longer than this

export async function warmPages() {
  const base = (process.env.SITE_URL || SITE_URL || "").replace(/\/$/, "");
  if (!base) return;
  const paths = ["/", "/blog", "/about", "/contact"];
  try {
    const rows = await sql`SELECT slug FROM posts WHERE published = 1 ORDER BY created_at DESC LIMIT 20`;
    for (const r of rows) paths.push(`/blog/${r.slug}`);
  } catch {
    // posts are warmed on their first visit if the lookup fails
  }
  const hit = (p) =>
    fetch(base + p, { headers: { "user-agent": "cache-warmer" }, cache: "no-store", signal: AbortSignal.timeout(WARM_BUDGET_MS) }).catch(() => null);
  // Homepage first (it wakes the database), then the rest a few at a time.
  await hit(paths[0]);
  const rest = paths.slice(1);
  while (rest.length) await Promise.all(rest.splice(0, 4).map(hit));
}

export function withRevalidate(handler) {
  return async (...args) => {
    const res = await handler(...args);
    if (res && res.status < 400) {
      try {
        revalidatePath("/", "layout");
      } catch (err) {
        console.error("[revalidate] revalidatePath failed:", err);
        return res;
      }
      try {
        await Promise.race([warmPages(), new Promise((r) => setTimeout(r, WARM_BUDGET_MS))]);
      } catch (err) {
        console.error("[revalidate] warm-up failed:", err);
      }
    }
    return res;
  };
}
