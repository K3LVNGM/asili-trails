// Business details used across the site. Replace every value marked TODO
// with your real details before going live; everything else follows.
export const SITE = {
  name: "Arusha Vista Tours",
  tagline: "Your window on wild Tanzania",
  description:
    "Tailor-made Tanzania safaris, Kilimanjaro climbs and Zanzibar holidays, planned and guided by a local team based in Arusha.",
  // TODO: real contact details
  phone: "+255 700 000 000",
  phoneHref: "tel:+255700000000",
  whatsapp: "255700000000", // digits only, international format, used for wa.me links
  email: "hello@arushavistatours.com",
  address: "Arusha, Tanzania",
  hours: "Mon – Sat · 08:00 – 18:00 EAT",
  // TODO: real profile links (leave "" to hide)
  social: {
    instagram: "",
    facebook: "",
    tripadvisor: "",
    google: "",
  },
  currency: "US$",
};

export const waLink = (text = "Hello Arusha Vista Tours, I'd like help planning a trip.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const money = (n: number) => `${SITE.currency}${n.toLocaleString("en-US")}`;
