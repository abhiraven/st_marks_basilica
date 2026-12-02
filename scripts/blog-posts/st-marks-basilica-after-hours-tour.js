// Blog post definition: "St. Mark's Basilica After-Hours Tour: Is It Worth It?".
// Seeded by scripts/seed-post.js (idempotent upsert by slug).
//
// Images: free-licence Unsplash photos (https://unsplash.com/license), hotlinked
// from the images.unsplash.com CDN — nothing is uploaded to storage.
//
// Facts checked against a typical after-hours product (Context Travel, "St Mark's Basilica
// After Hours Tour"): evening visit after closing; fixed entry slots (8, 9 or 10 pm) that
// can't be changed; late arrivals not admitted; about 2 hours; basilica closed to the
// public, only a few groups each night, groups of up to 10; includes the Pala d'Oro and the
// crypt (usually closed on daytime tours); modest dress; no bags over 40 × 30 × 20 cm;
// early booking recommended. Details vary by operator; no prices are given.

const SITE = "https://www.stmarksbasilicaentry.com";
const GYG = (path) => `https://www.getyourguide.com/venice-l35/${path}/?partner_id=6WVF80I&utm_medium=online_publisher&cmp=vacayin-stmarksbasilica`;
const ext = (href, text) => `<a target="_blank" rel="noopener noreferrer nofollow" href="${href}">${text}</a>`;
const unsplash = (id, w, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ""}&q=80&auto=format&fit=crop`;

module.exports = {
  title: "St. Mark’s Basilica After-Hours Tour: Is It Worth It?",
  slug: "st-marks-basilica-after-hours-tour",
  focusKeyword: "St. Mark’s Basilica after-hours tour",
  secondaryKeywords: ["St Mark's Basilica at night", "St Mark's Basilica crypt", "exclusive St Mark's tour"],
  seo_title: "St. Mark’s Basilica After-Hours Tour: Worth It?",
  meta_description:
    "Is a St. Mark's Basilica after-hours tour worth it? See what evening visits include, from the crypt to the Pala d'Oro, how they work and who they suit.",
  excerpt: "Golden mosaics without the crowds, plus areas daytime visitors rarely see. Here’s how after-hours tours of St. Mark’s work and whether one is for you.",
  category: "Travel Tips",
  cover_color: "amber",
  featured: 0,
  images: {
    cover: {
      unsplashId: "1531037263926-3aac5f5e3dfb",
      url: unsplash("1531037263926-3aac5f5e3dfb", 1200),
      alt: "St. Mark's Basilica illuminated at night, reflected in the wet paving of St. Mark's Square",
    },
    dome: {
      unsplashId: "1748075823664-f3fd7433fdb1",
      url: unsplash("1748075823664-f3fd7433fdb1", 1200, 900),
      alt: "Golden mosaic dome inside St. Mark's Basilica showing Christ surrounded by figures",
      caption: "Evening visits let you admire the golden mosaics in near silence.",
    },
    basin: {
      unsplashId: "1748367959778-12d026a20a99",
      url: unsplash("1748367959778-12d026a20a99", 1200, 900),
      alt: "The Campanile and Doge's Palace seen across St. Mark's Basin at dusk",
      caption: "After-hours tours start in the evening, once the daytime crowds have gone.",
    },
  },
  content: `<p>By day, St. Mark’s Basilica is one of the busiest sights in Venice. Once it closes, a few small groups are allowed back in for a very different experience. Here’s what a <strong>St. Mark’s Basilica after-hours tour</strong> includes, how it works and whether it’s worth the extra planning.</p>
<h2>What Is an After-Hours Tour?</h2>
<p>After-hours tours are evening visits run by specialist tour companies after the basilica closes to the public. Taking one well-known example, groups enter at fixed times in the evening, such as 8, 9 or 10 pm, and only a small number of groups are admitted each night. Group sizes are kept small, often around 10 people.</p>
<h2>What You Can See</h2>
<p>The big draw is space and silence. With the crowds gone, you can take in the golden mosaics at your own pace. Some evening visits also include areas that daytime visitors rarely see, such as the crypt, along with the Pala d’Oro, the jewelled golden altarpiece. Itineraries vary between operators, so check each listing.</p>
{{image:dome}}
<h2>Is It Worth It?</h2>
<h3>It’s worth it if you:</h3>
<ul><li><p>dislike crowds and want time to look closely</p></li><li><p>are interested in art, history or Byzantine mosaics</p></li><li><p>have already seen the basilica by day, or want one special visit</p></li></ul>
<h3>A daytime visit may be enough if you:</h3>
<ul><li><p>are on a tight budget</p></li><li><p>want flexible timing</p></li><li><p>are travelling with young children</p></li></ul>
<p>For daytime visits, a ${ext(GYG("venice-st-mark-s-sq-basilica-priority-small-group-tour-t391502"), "priority small-group tour of St. Mark’s")} is a good middle ground, while a ${ext(GYG("priority-access-st-mark-s-basilica-tour-with-terrace-access-t617827"), "tour with terrace access")} adds views over the square. Our guide to <a href="${SITE}/blog/st-marks-basilica-ticket-options">St. Mark’s ticket options</a> compares them.</p>
<h2>How Booking Works</h2>
<p>After-hours slots are few and fill early, so book well ahead, especially for spring and autumn. Entry times are usually fixed and can’t be changed, and latecomers may not be admitted. Read the cancellation policy carefully before paying.</p>
{{image:basin}}
<h2>Rules to Know</h2>
<ul><li><p><strong>Dress modestly:</strong> it’s still a place of worship, so cover shoulders and knees.</p></li><li><p><strong>Travel light:</strong> large bags and backpacks aren’t allowed.</p></li><li><p><strong>Be punctual:</strong> arrive early at the meeting point.</p></li></ul>
<p>Read our <a href="${SITE}/blog/st-marks-basilica-entry-guide">St. Mark’s Basilica entry guide</a> for the full rules.</p>
<h2>How to Compare After-Hours Tours</h2>
<p>Several companies offer a St. Mark’s Basilica after-hours tour, and they’re not all the same. Compare the entry time, the maximum group size and exactly which areas are included, such as the crypt or the Pala d’Oro. Check whether a walk around the square or the Doge’s Palace is added, and read recent reviews for comments on the guide.</p>
<h2>Frequently Asked Questions</h2>
<h3>Can you visit St. Mark’s Basilica at night?</h3>
<p>Yes, on special after-hours tours run by tour companies, with limited places.</p>
<h3>How long does an after-hours tour last?</h3>
<p>Many last around two hours, including time outside in the square. Check your listing for the exact timing, since it varies between companies.</p>
<h2>Make Your Choice</h2>
<p>An after-hours visit is a splurge, but it can be the most memorable hour of your trip. Find out <a href="${SITE}/blog/is-st-marks-basilica-guided-tour-worth-it">whether a guided tour of St. Mark’s is worth it</a>, then <a href="${SITE}/#tickets">compare St. Mark’s tickets and tours</a>.</p>`,
};
