// Corrections for homepage content saved in the database. Applied on every render
// (lib/home-content.js) and written back by scripts/fix-home-content.mjs.
// Removes claims the site can't back up as an affiliate guide (price guarantees,
// 24/7 support, "rated by over N travelers", guaranteed seats) and keeps the hero
// price badge and rating in line with the tour cards.

const RULES = [
  ["BEST PRICE GUARANTEE", "INDEPENDENT BOOKING GUIDE"],
  ["Best Price Guarantee", "Compare Before You Book"],
  ["Book direct and you won't find it cheaper elsewhere", "See partner prices side by side before you choose"],
  ["Instant Confirmation", "Quick Confirmation"],
  ["Your ticket is confirmed the moment you pay", "Most bookings are confirmed by email right away"],
  ["24/7 Support", "Partner Support"],
  ["Real people, ready to help before and during your visit", "Our booking partner's customer service handles changes"],
  ["Real Support, Real Fast", "Booking Support"],
  ["Questions answered by an actual human", "Handled by our booking partner after you book"],
  ["Guides Who Live Here", "Guided Options"],
  ["Guides Who Know This School", "Guided Options"],
  ["Local storytellers, not a scripted tour rep", "Check each tour for its guide and language"],
  ["Trained on the Spanish Riding School's own history, not a scripted tour rep", "Check each tour for its guide and language"],
  ["No Surprise Fees", "Clear Partner Prices"],
  ["The price at checkout is the price you pay", "The final price is shown at checkout"],
  ["Guaranteed Seat, No Line", "Reserved Ahead"],
  ["Guaranteed Entry Slot, No Line", "Timed Entry Booked Ahead"],
  ["Skip the Line, for Real", "Timed Entry Booked Ahead"],
  ["Window seating guaranteed, not first-come-first-served", "Window seating on most dinner cruises; check the listing"],
  ["guaranteed window seating", "window seating"],
  ["Guaranteed timed entry without the surface queue", "Timed entry without the surface queue"],
  ["| Official Prices & Skip-the-Line Tours", "| Prices & Skip-the-Line Tours"],
  ["| Official Skip-the-Line Prices & Booking", "| Skip-the-Line Prices & Booking"],
  ["Lock in your", "Book your"],

];

const SKIP = new Set(["url", "image", "price", "href", "backgroundImage", "collageMainImage", "collageImages", "slug", "id", "icon"]);
function walk(node) {
  if (Array.isArray(node)) return node.map(walk);
  if (node && typeof node === "object") {
    const o = {};
    for (const [k, v] of Object.entries(node)) o[k] = SKIP.has(k) ? v : walk(v);
    return o;
  }
  if (typeof node === "string") {
    let s = node;
    for (const [a, b] of RULES) s = s.split(a).join(b);
    return s.replace(/Rated by over [\d,]+\+? (travelers|travellers|visitors|guests)/g, "Ratings from our booking partner's verified reviews");
  }
  return node;
}
const num = (p) => {
  const m = String(p || "").replace(",", ".").match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : NaN;
};

export function fixHomeContent(content) {
  if (!content || typeof content !== "object") return content;
  const c = walk(content);
  const tours = Array.isArray(c.tours) ? c.tours : [];
  const prices = tours.map((t) => ({ raw: t.price, n: num(t.price) })).filter((p) => p.n > 0);
  if (c.hero && prices.length) {
    const low = prices.reduce((a, b) => (b.n < a.n ? b : a));
    c.hero = { ...c.hero, priceBadgeValue: low.raw };
  }
  const ratings = tours.map((t) => Number(t.rating)).filter((n) => n > 0 && n <= 5);
  if (c.hero && ratings.length) c.hero = { ...c.hero, ratingValue: `${Math.max(...ratings)}/5` };
  return c;
}
