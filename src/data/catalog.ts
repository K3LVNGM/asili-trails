import type { PhotoKey } from "./photos";

export interface Style {
  slug: string;
  name: string;
  kicker: string;
  photo: PhotoKey;
  intro: string;
  body: string[];
}

// Travel styles: each gets a landing page at /safaris/<slug>.
export const STYLES: Style[] = [
  {
    slug: "migration", name: "Great Migration Safaris", kicker: "Two million on the move", photo: "elephantPlains",
    intro: "Follow over a million wildebeest and zebra on their year-round loop through the Serengeti.",
    body: [
      "The Great Migration never stops moving. From January to March the herds calve on the southern plains around Ndutu. From April to June they head north-west through the central Serengeti and the Western Corridor, crossing the Grumeti River. From July to October they reach the far north, where the famous Mara River crossings happen. In November and December they return south with the short rains.",
      "Every one of our migration safaris is planned around where the herds are expected to be on your dates, and your guide stays in touch with other guides to find them each day.",
    ],
  },
  {
    slug: "classic", name: "Classic Wildlife Safaris", kicker: "The northern circuit", photo: "giraffe",
    intro: "Tarangire, Lake Manyara, the Serengeti and the Ngorongoro Crater — the safari most people dream of.",
    body: ["Our classic safaris cover Tanzania's northern circuit, home to the Big Five and some of the best wildlife viewing in Africa, all year round. Every trip is private, so you set the pace."],
  },
  {
    slug: "short", name: "Short Safaris (1–4 days)", kicker: "Big parks, little time", photo: "lion",
    intro: "Quick trips that fit around a climb, a beach holiday or a business visit.",
    body: ["Short on time doesn't mean short on wildlife. These trips focus on the parks closest to Arusha, with minimal driving."],
  },
  {
    slug: "honeymoon", name: "Honeymoon Safaris", kicker: "Bush & beach for two", photo: "lodge",
    intro: "Intimate camps, private dinners under the stars and Zanzibar to finish.",
    body: ["We plan honeymoons around time together: fewer early starts if you prefer, private decks, romantic touches arranged quietly in the background, and a few days on the Indian Ocean to finish."],
  },
  {
    slug: "family", name: "Family Safaris", kicker: "Wild adventures for all ages", photo: "elephantFront",
    intro: "Shorter drives, family rooms, swimming pools and guides who love working with children.",
    body: ["A safari is one of the best family holidays there is. We choose lodges with family rooms and pools, keep driving days short, and pair you with guides who bring the bush to life for children."],
  },
  {
    slug: "budget", name: "Budget & Camping Safaris", kicker: "Great value, real adventure", photo: "savannaSunset",
    intro: "Camp inside the parks or join a small group to see the Serengeti for less.",
    body: ["Budget doesn't mean cutting corners on what matters. You still get a well-maintained 4x4, a professional guide and full park fees — we save on accommodation by camping or staying just outside the parks."],
  },
  {
    slug: "luxury", name: "Luxury Safaris", kicker: "The very best of Tanzania", photo: "acacia",
    intro: "Exclusive camps in prime wildlife areas, fly-in options and every detail handled.",
    body: ["Our luxury safaris use the best-located camps in each park, with fly-in options to save long drives, private guides and all-inclusive stays."],
  },
  {
    slug: "beach", name: "Safari & Zanzibar Beach", kicker: "Bush to beach", photo: "zanzibar",
    intro: "Combine the Serengeti with white sand and turquoise water on Zanzibar.",
    body: ["It's a short flight from the safari parks to Zanzibar, so it's easy to finish your trip with a few days on the beach, a tour of Stone Town and snorkelling on the reef."],
  },
  {
    slug: "photography", name: "Photography Safaris", kicker: "Chase the light", photo: "leopard",
    intro: "Longer days in the field, a guide who understands light and angles, and room for your kit.",
    body: ["Any of our safaris can be run as a photography trip: an extra-long day in the field with packed meals, a vehicle with bean bags and charging, and a guide who knows how to position for light and background."],
  },
  {
    slug: "trekking", name: "Kilimanjaro & Mount Meru", kicker: "Roof of Africa", photo: "kili",
    intro: "Climb Africa's highest mountain with an experienced, fairly paid mountain crew.",
    body: ["We run climbs on all the main Kilimanjaro routes and on Mount Meru. Our guides are licensed and first-aid trained, we check your oxygen levels twice a day, and our porters are paid fairly and carry legal loads."],
  },
  {
    slug: "cultural", name: "Cultural Experiences", kicker: "Meet the people", photo: "greenHills",
    intro: "Coffee farms, Chagga villages, Maasai bomas and the streets of Stone Town.",
    body: ["Tanzania's people are as memorable as its wildlife. These experiences are run with local communities, who receive a direct share of what you pay."],
  },
  {
    slug: "day-trips", name: "Day Trips", kicker: "From Arusha & Moshi", photo: "rhinos",
    intro: "Single-day game drives, waterfall hikes and cultural tours.",
    body: ["Perfect for a free day before or after a climb or longer safari. Pick-up from any hotel in Arusha or Moshi."],
  },
];

export interface Destination {
  slug: string;
  name: string;
  kicker: string;
  photo: PhotoKey;
  summary: string;
  body: string[];
  facts: [string, string][];
  wildlife: string[];
}

export const DESTINATIONS: Destination[] = [
  {
    slug: "serengeti", name: "Serengeti National Park", kicker: "Endless plains", photo: "elephantPlains",
    summary: "14,750 km² of grassland and the stage for the Great Migration.",
    body: [
      "The Serengeti is Tanzania's most famous park and one of the best places in the world to see big cats. Its name comes from the Maasai word for 'endless plains', and it's easy to see why.",
      "The park is home to the Great Migration, but resident wildlife — lion, leopard, cheetah, elephant and giraffe — can be seen all year, especially in the central Seronera area.",
    ],
    facts: [["Size", "14,750 km²"], ["Best for", "Migration, big cats"], ["Best time", "All year"], ["From Arusha", "7 hrs drive · 1 hr flight"]],
    wildlife: ["Wildebeest", "Lion", "Leopard", "Cheetah", "Elephant", "Hyena"],
  },
  {
    slug: "ngorongoro", name: "Ngorongoro Crater", kicker: "Africa's Eden", photo: "crater",
    summary: "The world's largest intact volcanic caldera, home to around 25,000 large animals.",
    body: [
      "The Ngorongoro Crater is a collapsed volcano 600 metres deep and around 19 kilometres across. Its floor is a self-contained world of grassland, swamp, forest and a soda lake.",
      "It's one of the best places in Tanzania to see the endangered black rhino, and you can see the Big Five in a single morning.",
    ],
    facts: [["Size", "260 km² crater floor"], ["Best for", "Big Five, black rhino"], ["Best time", "All year"], ["From Arusha", "3 hrs drive"]],
    wildlife: ["Black rhino", "Lion", "Elephant", "Buffalo", "Flamingo", "Hippo"],
  },
  {
    slug: "tarangire", name: "Tarangire National Park", kicker: "Baobab country", photo: "elephantGreen",
    summary: "Ancient baobabs and some of the largest elephant herds in Tanzania.",
    body: [
      "Tarangire is often overlooked, but in the dry season (June – October) it's one of the best parks in East Africa, as wildlife crowds along the Tarangire River.",
      "It's also a birdwatcher's paradise, with more than 550 species recorded.",
    ],
    facts: [["Size", "2,850 km²"], ["Best for", "Elephants, birds"], ["Best time", "June – October"], ["From Arusha", "2 hrs drive"]],
    wildlife: ["Elephant", "Lion", "Giraffe", "Python", "Kudu", "Oryx"],
  },
  {
    slug: "lake-manyara", name: "Lake Manyara", kicker: "Rift Valley lake", photo: "greenHills",
    summary: "Groundwater forest, a soda lake and the famous tree-climbing lions.",
    body: ["Lake Manyara sits at the foot of the Great Rift Valley escarpment. The park's forest, swamps and lake shore support baboons, elephants, hippos and thousands of flamingos and pelicans."],
    facts: [["Size", "330 km²"], ["Best for", "Birds, tree-climbing lions"], ["Best time", "All year"], ["From Arusha", "1.5 hrs drive"]],
    wildlife: ["Flamingo", "Baboon", "Elephant", "Hippo", "Lion", "Pelican"],
  },
  {
    slug: "kilimanjaro", name: "Mount Kilimanjaro", kicker: "Roof of Africa", photo: "kili",
    summary: "Africa's highest mountain at 5,895 m — and the world's highest free-standing peak.",
    body: [
      "Kilimanjaro can be climbed by anyone in good health with no technical skills. The challenge is altitude, so choosing the right route and enough days matters more than fitness.",
      "The lower slopes around Moshi are home to the Chagga people, with coffee farms and waterfalls well worth a visit.",
    ],
    facts: [["Height", "5,895 m"], ["Best for", "Trekking"], ["Best time", "Jan – Mar · Jun – Oct"], ["Gateway", "Moshi"]],
    wildlife: ["Colobus monkey", "Blue monkey", "White-necked raven", "Four-striped mouse"],
  },
  {
    slug: "zanzibar", name: "Zanzibar", kicker: "Spice islands", photo: "zanzibar",
    summary: "White sand, turquoise water and the Swahili history of Stone Town.",
    body: [
      "Zanzibar is just a short flight from the safari parks. Stone Town, its old quarter, is a UNESCO World Heritage Site full of carved wooden doors, markets and rooftop cafés.",
      "The north coast has beaches you can swim from at any tide, while the east coast is quieter, with tidal lagoons and kite-surfing.",
    ],
    facts: [["Flight from Arusha", "1 hr 20 mins"], ["Best for", "Beach, culture, diving"], ["Best time", "June – March"], ["Water temp", "26 – 29 °C"]],
    wildlife: ["Red colobus monkey", "Green turtle", "Dolphin", "Reef fish"],
  },
  {
    slug: "arusha", name: "Arusha & Mount Meru", kicker: "Safari capital", photo: "giraffe",
    summary: "The starting point for every northern safari, with its own national park and mountain.",
    body: ["Arusha is the gateway to the northern parks. Arusha National Park, just outside the city, covers the slopes of Mount Meru and is one of the few parks where you can walk and canoe."],
    facts: [["Altitude", "1,400 m"], ["Best for", "Day trips, walking"], ["Best time", "All year"], ["Airport", "Kilimanjaro (JRO)"]],
    wildlife: ["Giraffe", "Colobus monkey", "Buffalo", "Flamingo"],
  },
];

// Sample reviews: replace with real guest reviews (with permission) before launch.
// TODO: sample reviews. Replace them with real guest reviews (e.g. from TripAdvisor or Google) before launch.
export const REVIEWS = [
  { name: "Eleanor W.", place: "United Kingdom", trip: "6-Day Great Migration Safari", rating: 5, date: "Aug 2026", text: "We saw a river crossing on our second morning, and our guide had us positioned perfectly. Every camp was better than the last." },
  { name: "Priya N.", place: "Singapore", trip: "8-Day Kilimanjaro: Lemosho", rating: 5, date: "Jul 2026", text: "The guides read the mountain perfectly. Reaching Uhuru Peak at sunrise was the hardest, most beautiful thing I've ever done — and I felt safe the whole way." },
  { name: "The Okafor family", place: "United States", trip: "6-Day Family Safari", rating: 5, date: "Jun 2026", text: "Travelling with two young children felt effortless. The team built the pace around them, and our guide turned every drive into a story." },
  { name: "Sofia M.", place: "Italy", trip: "6-Day Zanzibar: Spice & Shore", rating: 5, date: "Feb 2026", text: "Stone Town at dusk, the spice farm, then days of nothing but warm sand. Everything ran on time." },
  { name: "Daniel B.", place: "Norway", trip: "12-Day Grand Tanzania Safari", rating: 5, date: "Jan 2026", text: "Twelve days, four parks, one seamless journey. Not a single transfer felt rushed." },
  { name: "Amara & Tendai", place: "South Africa", trip: "7-Day Honeymoon", rating: 5, date: "Dec 2025", text: "They surprised us with a private dinner in the bush on our anniversary. The kind of touch you can't plan for — but they did." },
];

export const FAQS: { q: string; a: string; group: string }[] = [
  { group: "Planning", q: "When is the best time to go on safari in Tanzania?", a: "Wildlife viewing is good all year. The dry season (June – October) is best for general game viewing and the Mara River crossings. January – March is calving season in the southern Serengeti. April and May are the long rains: quieter, greener and cheaper, though some camps close." },
  { group: "Planning", q: "How many days do I need?", a: "We recommend at least five or six days to include the Serengeti and the Ngorongoro Crater without rushing. Three days is enough for Tarangire and the crater. For Kilimanjaro, choose seven or eight days for the best chance of reaching the summit." },
  { group: "Planning", q: "Are your safaris private?", a: "Yes. Unless you choose a group camping trip, every safari is private: the vehicle and guide are yours alone, so you can change the plan as you go." },
  { group: "Planning", q: "Can you tailor an itinerary?", a: "Every itinerary on this site is a starting point. Tell us your dates, budget and interests and we'll adjust the parks, lodges and pace to suit you — there's no charge for planning." },
  { group: "Booking & payment", q: "How do I book?", a: "Send an enquiry or message us on WhatsApp. We'll reply within 24 hours with a tailored quote. When you're happy, we confirm with a deposit and send your booking confirmation and invoice." },
  { group: "Booking & payment", q: "How much deposit do you need?", a: "A 30% deposit confirms your booking, with the balance due 60 days before travel. Payment is by bank transfer or card (a card fee may apply)." },
  { group: "Booking & payment", q: "What is your cancellation policy?", a: "Our cancellation terms are set out in full on the Terms page, and depend on how close to departure you cancel. We strongly recommend travel insurance that covers cancellation." },
  { group: "Booking & payment", q: "Are prices per person?", a: "Yes, prices are per person in US dollars, based on the group size shown. Single travellers pay a supplement. Prices vary by season, so your quote will confirm the exact cost for your dates." },
  { group: "Travel", q: "Do I need a visa for Tanzania?", a: "Most visitors need a visa, which you can apply for online through the official Tanzania e-visa site before travelling. Check current requirements for your nationality." },
  { group: "Travel", q: "Do I need vaccinations?", a: "A yellow fever certificate is required if you arrive from (or transit for more than 12 hours through) a country with a risk of yellow fever. Malaria prevention is recommended. Please check with a travel clinic before you go." },
  { group: "Travel", q: "Which airport should I fly into?", a: "For safaris and Kilimanjaro, fly into Kilimanjaro International Airport (JRO), about 45 minutes from Arusha. For Zanzibar, fly into Abeid Amani Karume International Airport (ZNZ)." },
  { group: "Travel", q: "What should I pack?", a: "Neutral-coloured, light layers; a warm fleece for early mornings; a sun hat, sunscreen and sunglasses; binoculars; and a soft bag (domestic flights have a 15 kg limit in soft luggage). We send a full packing list after booking." },
  { group: "Kilimanjaro", q: "How hard is it to climb Kilimanjaro?", a: "No technical climbing is needed, but it's a serious trek at high altitude. Good general fitness, the right route and enough days to acclimatise matter most." },
  { group: "Kilimanjaro", q: "What happens if I get altitude sickness?", a: "Our guides check your oxygen levels and pulse twice a day and carry emergency oxygen. If you show serious symptoms, a guide will take you down immediately — descending is the most effective treatment." },
  { group: "Kilimanjaro", q: "How much should I tip the crew?", a: "Tipping is customary. As a guide, budget around US$250–350 per climber for a 7–8 day climb, shared among the crew. We give you a clear tipping guide before your climb." },
];
