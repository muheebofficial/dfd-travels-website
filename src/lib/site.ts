// Single source of truth for brand + contact details.
// Everything here came from the client's logo, business card and Instagram profile.

export const site = {
  name: "DFD Travels & Tours Nig. Ltd.",
  shortName: "DFD Travels",
  tagline: "In God we trust",
  description:
    "DFD Travels & Tours is a Nigerian travel agency offering flight tickets, Umrah packages, visa assistance, work visa placement and holiday tours from our offices in Kano and Abuja.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: "+2348069441413",
  phoneDisplay: "+234 806 944 1413",
  email: "dfdtraveltours@gmail.com",
  whatsapp: "https://wa.me/2348069441413",
  instagram: "https://www.instagram.com/dfdtraveltours",
  ceo: "Fuad Hassan Jibrin",
  ceoAlias: "Dandogo",
  // The logo shows RC 9659657 but the business card shows 566957. Left out of
  // the site text until the client confirms which one is correct.
  rcNumber: null as string | null,
  offices: [
    {
      id: "kano",
      name: "Head Office, Kano",
      street: "6 Bompai Road",
      locality: "Kano",
      region: "Kano State",
      country: "NG",
    },
    {
      id: "abuja",
      name: "Abuja Branch",
      street: "No. 7 Aminu Kano Way",
      locality: "Abuja",
      region: "Federal Capital Territory",
      country: "NG",
    },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/flights", label: "Flights" },
  { href: "/destinations", label: "Destinations" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function abs(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function whatsappLink(text?: string) {
  return text ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : site.whatsapp;
}
