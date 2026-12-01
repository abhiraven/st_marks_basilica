// Blog post definition: "Acqua Alta in Venice: What High Water Means for Your Visit to St. Mark's".
// Seeded by scripts/seed-post.js (idempotent upsert by slug).
//
// Images: free-licence Unsplash photos (https://unsplash.com/license), hotlinked
// from the images.unsplash.com CDN — nothing is uploaded to storage.
//
// Facts checked against: Euronews (Nov 2022) — glass barriers about 1 m high around
// St Mark's Basilica, parts of St Mark's Square at about 80 cm, MOSE raised when a tide
// of 110 cm or more is forecast, in use since after the November 2019 floods;
// Comune di Venezia tide forecast service (Centro Maree). No dates or prices invented.

const GYG = (path) => `https://www.getyourguide.com/venice-l35/${path}/?partner_id=6WVF80I&utm_medium=online_publisher&cmp=vacayin-stmarksbasilica`;
const ext = (href, text) => `<a target="_blank" rel="noopener noreferrer nofollow" href="${href}">${text}</a>`;
const unsplash = (id, w, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ""}&q=80&auto=format&fit=crop`;

module.exports = {
  title: "Acqua Alta in Venice: What High Water Means for Your Visit to St. Mark’s",
  slug: "acqua-alta-venice-guide",
  focusKeyword: "acqua alta in Venice",
  secondaryKeywords: ["Venice high water", "Venice flooding St Mark's Square", "MOSE barrier Venice"],
  seo_title: "Acqua Alta Venice: High Water Guide for Visitors",
  meta_description:
    "Worried about acqua alta in Venice? Learn what high water is, when it happens, how MOSE and St. Mark's glass barriers work and how to plan around it.",
  excerpt: "Flooded squares, raised walkways and a giant sea barrier: what Venice’s famous high tides really mean for your visit to St. Mark’s.",
  category: "Travel Tips",
  cover_color: "blue",
  featured: 0,
  images: {
    cover: {
      unsplashId: "1685731860996-aeb55dcbfa68",
      url: unsplash("1685731860996-aeb55dcbfa68", 1200),
      alt: "Visitors with umbrellas crossing a wet, reflective St. Mark's Square in Venice",
    },
    night: {
      unsplashId: "1771154144368-eabf57adbf39",
      url: unsplash("1771154144368-eabf57adbf39", 1200, 900),
      alt: "St. Mark's Square at night with illuminated arcades reflected in the wet paving",
      caption: "St. Mark’s Square is one of the lowest points in Venice, so it’s often the first to get wet.",
    },
  },
  content: `<p>Few sights are as surreal as St. Mark’s Square under a sheet of seawater. This is <strong>acqua alta in Venice</strong>, the city’s famous high water. It’s a natural part of life in the lagoon, and it rarely ruins a trip. Here’s what it is, when it happens and how to plan your visit around it.</p>
<h2>What Is Acqua Alta?</h2>
<p>Acqua alta, Italian for “high water”, happens when unusually high tides in the northern Adriatic combine with wind and low air pressure. The sea rises into the lagoon and spills over the lowest parts of the city. It usually lasts a few hours, peaking around high tide before the water drains away again.</p>
<p>High water is most common from autumn into winter, although it can occur at other times of year.</p>
<h2>Why St. Mark’s Floods First</h2>
<p>St. Mark’s Square is among the lowest areas of Venice. Parts of it lie only about 80 centimetres above the reference sea level, so even a moderate tide can reach the paving. The water often bubbles up through the drains before it flows in from the waterfront.</p>
{{image:night}}
<h2>How Venice Protects Itself</h2>
<h3>The MOSE barrier</h3>
<p>After the severe floods of November 2019, Venice began using MOSE, a system of mobile barriers at the lagoon’s inlets. The barriers are raised when a tide of 110 centimetres or more is forecast, holding back the sea and keeping much of the city dry.</p>
<h3>Glass barriers around the Basilica</h3>
<p>Because MOSE isn’t raised for smaller tides, St. Mark’s Basilica also has its own defence. In 2022, glass barriers about one metre high were installed around the church to stop seawater reaching its precious marble floors and mosaics.</p>
<h2>What Happens on a High-Water Day</h2>
<p>When a high tide is forecast, the city warns residents and visitors, and raised wooden walkways may be set out along busy routes. Shops sell disposable waterproof overshoes, and life generally carries on. Some sights may adjust their access, so check before you go.</p>
<h2>How to Plan Around Acqua Alta</h2>
<ul><li><p><strong>Check the tide forecast.</strong> The City of Venice publishes forecasts online, so you can see the expected peak and its timing.</p></li><li><p><strong>Visit St. Mark’s outside the peak.</strong> High water usually lasts only a few hours.</p></li><li><p><strong>Pack waterproof footwear</strong> if you’re travelling in autumn or winter.</p></li><li><p><strong>Keep plans flexible.</strong> Book a timed entry and allow some slack.</p></li></ul>
<p>A timed ticket helps you avoid long queues on busy days. A ${ext(GYG("venice-st-mark-s-basilica-skip-the-line-ticket-audio-app-t395051"), "St. Mark’s Basilica skip-the-line ticket with audio app")} is a simple option, and our <a href="/blog/st-marks-basilica-entry-guide">St. Mark’s Basilica entry guide</a> covers the rules.</p>
<h2>Frequently Asked Questions</h2>
<h3>Should I avoid Venice because of acqua alta?</h3>
<p>No. High water is usually brief, and the city is well prepared for it.</p>
<h3>Does St. Mark’s Basilica close during acqua alta?</h3>
<p>The glass barriers protect it from many tides, but access can change on exceptional days. Check the basilica’s official channels on the day.</p>
<h2>Plan Your Visit</h2>
<p>With a quick look at the forecast, high water becomes a memorable part of your trip. Find out <a href="/blog/how-long-st-marks-basilica">how long you need at St. Mark’s Basilica</a>, then <a href="/#tickets">compare St. Mark’s tickets and tours</a>.</p>`,
};
