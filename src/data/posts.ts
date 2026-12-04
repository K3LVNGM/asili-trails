import type { PhotoKey } from "./photos";

export interface Post {
  slug: string;
  title: string;
  cat: string;
  date: string; // ISO
  photo: PhotoKey;
  read: string;
  excerpt: string;
  body: string; // simple HTML
}

export const POSTS: Post[] = [
  {
    slug: "great-migration-month-by-month",
    title: "Where is the Great Migration? A month-by-month guide",
    cat: "Planning", date: "2026-06-12", photo: "elephantPlains", read: "6 min",
    excerpt: "Timing is everything. Here's where the herds usually are through the year — and where to stay to see them.",
    body: `<p>The Great Migration is a year-round loop of around 1.5 million wildebeest and 300,000 zebra through the Serengeti and Kenya's Maasai Mara. The herds follow the rain and fresh grass, so their exact position changes from year to year — but the general pattern is reliable.</p>
<h2>January – March: calving season</h2><p>The herds gather on the short-grass plains of the southern Serengeti and Ndutu. Around half a million calves are born within a few weeks, drawing lion, cheetah and hyena. This is the best time for predator action.</p>
<h2>April – May: the long rains</h2><p>The herds start moving north-west. This is low season: green, quiet and cheaper, though some seasonal camps close.</p>
<h2>June – July: the Western Corridor</h2><p>The herds reach the Grumeti River, where the first crossings happen in front of large crocodiles.</p>
<h2>July – October: the Mara River</h2><p>The famous crossings. The herds move back and forth across the Mara River in the far north of the Serengeti. Stay in the Kogatende area for the best chances.</p>
<h2>November – December: heading south</h2><p>The short rains bring the herds back south through the eastern Serengeti towards the calving grounds.</p>
<p>Want to see it? Our <a href="/tours/6-day-great-migration-safari/">6-Day Great Migration Safari</a> is planned around where the herds are on your dates.</p>`,
  },
  {
    slug: "which-kilimanjaro-route",
    title: "Which Kilimanjaro route is right for you?",
    cat: "Kilimanjaro", date: "2026-05-02", photo: "kili", read: "7 min",
    excerpt: "Machame, Lemosho, Marangu or Rongai — comparing scenery, crowds, success rates and how hard each one really is.",
    body: `<p>There are seven main routes up Kilimanjaro. The four we run most are below. The single most important factor is time: more days on the mountain means better acclimatisation and a higher chance of reaching the summit.</p>
<h2>Lemosho (8 days) — our top pick</h2><p>Scenic, quiet for the first few days and with the best acclimatisation profile. The highest success rate of the routes we run.</p>
<h2>Machame (7 days) — most popular</h2><p>Varied scenery and good acclimatisation. Busier than Lemosho, but excellent value.</p>
<h2>Marangu (6 days) — huts, not tents</h2><p>The only route with hut accommodation. Gentle gradient, but you go up and down the same way.</p>
<h2>Rongai (7 days) — quiet and dry</h2><p>Approaches from the north. Drier and less crowded, a good choice in the rainy months.</p>
<p>See all our <a href="/kilimanjaro/">Kilimanjaro climbs</a>, or ask us which route suits you.</p>`,
  },
  {
    slug: "first-safari-tips",
    title: "Your first safari: 10 things we wish everyone knew",
    cat: "Advice", date: "2026-04-10", photo: "lodge", read: "8 min",
    excerpt: "From what to wear to why the best sightings happen after lunch — practical advice from our guides.",
    body: `<ol><li><strong>Start early.</strong> Animals are most active at dawn and dusk.</li><li><strong>Bring binoculars.</strong> One pair each makes a huge difference.</li><li><strong>Wear neutral colours.</strong> Khaki, olive and beige. Avoid dark blue and black, which attract tsetse flies.</li><li><strong>Layer up.</strong> Mornings can be cold in the highlands and on the crater rim.</li><li><strong>Pack soft bags.</strong> Light aircraft have a 15 kg limit in soft luggage.</li><li><strong>Be patient.</strong> Waiting at a sighting often pays off.</li><li><strong>Ask your guide everything.</strong> They love to share what they know.</li><li><strong>Stay in the vehicle.</strong> Except where it's safe and allowed.</li><li><strong>Charge as you go.</strong> Our vehicles have charging points.</li><li><strong>Put the camera down sometimes.</strong> Some moments are better just watched.</li></ol>`,
  },
  {
    slug: "48-hours-in-stone-town",
    title: "48 hours in Stone Town",
    cat: "Zanzibar", date: "2026-03-08", photo: "zanzibar", read: "5 min",
    excerpt: "Carved doors, spice markets, rooftop sunsets and the best street food on the island.",
    body: `<p>Stone Town is the old heart of Zanzibar City and a UNESCO World Heritage Site. Two days is perfect.</p><h2>Day one</h2><p>Start with a guided walk: the Old Fort, the House of Wonders, the Anglican Cathedral built over the old slave market, and Darajani Market. In the evening, watch the sunset from a rooftop, then eat at the Forodhani Gardens night market.</p><h2>Day two</h2><p>Take a spice farm tour in the morning to see cloves, nutmeg, vanilla and cinnamon growing. In the afternoon, take a boat to Prison Island to see the giant tortoises, then end with a sunset dhow cruise.</p>`,
  },
  {
    slug: "responsible-safari",
    title: "How to make your safari more responsible",
    cat: "Conservation", date: "2026-02-14", photo: "rhino", read: "6 min",
    excerpt: "Small choices that make a real difference to wildlife and the communities who live alongside it.",
    body: `<p>Tourism pays for much of the conservation work in Tanzania's parks. Here's how to make sure your trip helps.</p><h2>Choose a local operator</h2><p>Booking with a Tanzanian company keeps more of your money in the country.</p><h2>Respect the wildlife</h2><p>Ask your guide to keep a respectful distance, never to crowd a sighting and to stay on tracks where off-road driving isn't allowed.</p><h2>Support fair treatment of crews</h2><p>On Kilimanjaro, choose a company that pays porters fairly and limits their loads.</p><h2>Buy local</h2><p>Buy crafts directly from co-operatives and community projects.</p>`,
  },
  {
    slug: "safari-camera-kit",
    title: "What camera kit to bring on safari",
    cat: "Photography", date: "2026-01-20", photo: "leopard", read: "9 min",
    excerpt: "What to bring, what to leave and how to be ready when the light and the leopard arrive together.",
    body: `<p>You don't need a huge kit to take great safari photos. Here's what we recommend.</p><h2>Lenses</h2><p>A 100–400 mm (or 150–600 mm) zoom covers most wildlife. Add a wide-angle zoom for landscapes and camp life.</p><h2>Support</h2><p>A bean bag is more useful than a tripod in a vehicle. We provide them on request.</p><h2>Power and storage</h2><p>Bring spare batteries and plenty of memory cards. Our vehicles have charging points.</p><h2>Settings</h2><p>Use a fast shutter speed (1/1000s or faster for action) and continuous autofocus. Shoot in the soft light of early morning and late afternoon.</p>`,
  },
];

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
