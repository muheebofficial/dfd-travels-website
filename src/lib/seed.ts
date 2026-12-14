import type { InStatement } from "@libsql/client";

// Starter content built from what DFD already advertises on Instagram.
// Prices are deliberately left out of the database; add them from the admin
// panel once the owner confirms current rates.

const services = [
  {
    slug: "flight-tickets",
    title: "Flight Tickets & Reservations",
    icon: "plane",
    summary: "Local and international flights booked at honest fares, with rebooking and date-change support.",
    description:
      "We search across major airlines to find you a fare that fits your budget and your schedule. Whether you are flying Abuja to Dubai for business or taking the family to Jeddah, we handle the booking, the reservation and any later date changes so you are never left chasing an airline.\n\nTell us where you are going and when, and we will come back with the best options on the day you ask.",
    price_from: null,
  },
  {
    slug: "umrah-packages",
    title: "Umrah Packages",
    icon: "kaaba",
    summary: "Economy and luxury Umrah packages with visa, flights, accommodation and guided support.",
    description:
      "Our Umrah packages are built around comfort, convenience and trust. Each package covers your Umrah visa, return flights, hotel stays in Makkah and Madinah, ground transport and a guide, so you can focus on your worship.\n\nWe run Economy and Luxury tiers, with Ramadan departures available. Group sizes are kept manageable and every pilgrim receives a pre-departure briefing.",
    price_from: null,
  },
  {
    slug: "visa-assistance",
    title: "Visa Assistance",
    icon: "passport",
    summary: "Guidance and document handling for visit and tourist visas to the UK, Schengen, the Gulf, Africa and Asia.",
    description:
      "A visa refusal costs time and money. We guide you through the document checklist, review your file before submission and book the appointment, so your application goes in complete and correct.\n\nDestinations we regularly handle include the United Kingdom, Schengen countries, Saudi Arabia, the UAE, Qatar, Egypt, Kenya, South Africa, Ethiopia, India and Morocco. Approval is always the decision of the embassy, and we will be upfront about your chances.",
    price_from: null,
  },
  {
    slug: "work-visa-placement",
    title: "Work Visa Placement",
    icon: "briefcase",
    summary: "Freelance and employment visa packages for Qatar, Oman, Kuwait, Turkey and Germany.",
    description:
      "We help skilled and semi-skilled workers pursue legitimate overseas employment, with packages that can include the work visa, accommodation, airport pick-up, medicals and work ID, depending on the destination.\n\nWe explain every cost and every requirement before you pay anything. Contact us for the current list of available roles and countries.",
    price_from: null,
  },
  {
    slug: "business-trips",
    title: "Business & Trade Trips",
    icon: "globe",
    summary: "Trade fair and sourcing trips such as the Canton Fair in Guangzhou, China.",
    description:
      "Meet suppliers face to face. We organise business travel for traders and company teams, including visas, flights, accommodation and local support for events like the Canton Fair in Guangzhou.\n\nWe can also arrange airport transfers and a local contact so your first trip is productive.",
    price_from: null,
  },
  {
    slug: "holiday-tour-packages",
    title: "Holiday & Tour Packages",
    icon: "palm",
    summary: "Curated getaways to Dubai, Ghana and beyond, with flights, hotels and tours included.",
    description:
      "From a Dubai city break to a cultural trip to Accra, our holiday packages bundle flights, accommodation, transfers and guided tours into one clear price.\n\nWe can also build a custom itinerary for couples, families and groups.",
    price_from: null,
  },
];

const destinations = [
  ["jeddah", "Jeddah", "Saudi Arabia", "JED", "Middle East", "Gateway to Makkah for Umrah and Hajj travellers.", "Umrah"],
  ["madinah", "Madinah", "Saudi Arabia", "MED", "Middle East", "Home of the Prophet's Mosque, a key stop on every Umrah itinerary.", "Umrah"],
  ["dubai", "Dubai", "United Arab Emirates", "DXB", "Middle East", "Shopping, skyline and a busy hub for connections across the world.", "Popular"],
  ["doha", "Doha", "Qatar", "DOH", "Middle East", "A modern Gulf capital and a major work and transit destination.", "Work visa"],
  ["muscat", "Muscat", "Oman", "MCT", "Middle East", "Mountains, coast and a growing market for overseas work.", "Work visa"],
  ["kuwait-city", "Kuwait City", "Kuwait", "KWI", "Middle East", "A Gulf employment destination with direct links from Nigeria via hubs.", "Work visa"],
  ["istanbul", "Istanbul", "Turkey", "IST", "Europe", "Where Europe meets Asia, popular for tourism and business.", "Popular"],
  ["cairo", "Cairo", "Egypt", "CAI", "Africa", "The pyramids, the Nile and an easy connecting hub.", "Tourism"],
  ["accra", "Accra", "Ghana", "ACC", "Africa", "A short West African hop with rich culture and easy entry.", "Tour package"],
  ["guangzhou", "Guangzhou", "China", "CAN", "Asia", "Host city of the Canton Fair and a sourcing capital.", "Business"],
  ["london", "London", "United Kingdom", "LHR", "Europe", "Study, family visits, business and tourism.", "Visa support"],
  ["frankfurt", "Frankfurt", "Germany", "FRA", "Europe", "Europe's gateway for work, study and Schengen travel.", "Visa support"],
  ["nairobi", "Nairobi", "Kenya", "NBO", "Africa", "East Africa's hub for business and safari travel.", "Tourism"],
  ["addis-ababa", "Addis Ababa", "Ethiopia", "ADD", "Africa", "A major African connecting hub with excellent onward links.", "Connections"],
  ["johannesburg", "Johannesburg", "South Africa", "JNB", "Africa", "Business, shopping and safari gateway.", "Tourism"],
  ["casablanca", "Casablanca", "Morocco", "CMN", "Africa", "North African culture, coast and cuisine.", "Tourism"],
] as const;

const posts = [
  {
    slug: "how-to-prepare-for-your-first-umrah-from-nigeria",
    title: "How to Prepare for Your First Umrah from Nigeria",
    excerpt:
      "A calm, practical checklist covering passport, vaccinations, packing and what to expect, so your first Umrah is spiritually focused and stress free.",
    content: `Your first Umrah deserves careful preparation so that your attention stays on worship. This checklist covers the practical side.

## Get your documents ready early

Check that your international passport is valid for at least six months beyond your travel date and has blank pages. Passport renewals can take weeks, so do this first. Prepare clear passport photographs with a white background, and keep digital copies of everything.

## Confirm health requirements

Saudi Arabia publishes health requirements for pilgrims, including required vaccinations, and these can change from year to year. Ask your travel agent or visit a recognised vaccination centre well ahead of your flight and keep your vaccination certificate with your passport.

## Choose your package carefully

Compare what is actually included: visa, flights, hotels, distance of the hotel from the Haram, transport between Makkah and Madinah, and whether a guide travels with the group. A lower price often means a longer walk or a shared room, so ask before you pay.

## Pack light and pack smart

Take comfortable walking footwear, unscented toiletries, a small prayer mat, a light bag for the Haram, and any personal medication in its original packaging. Pilgrims often walk long distances, so comfort matters more than quantity.

## Learn the rites beforehand

Read through the steps of Umrah: ihram, tawaf, sa'i and halq or taqsir. Ask your guide to walk your group through them before departure.

## Plan the practical details

Share your itinerary with family, carry local currency or a travel card, and save your agent's phone number. At DFD Travels, every pilgrim receives a pre-departure briefing so nothing feels unfamiliar.

*Requirements change. Always confirm current visa and health rules with us before you book.*`,
  },
  {
    slug: "common-visa-application-mistakes-nigerians-make",
    title: "7 Visa Application Mistakes That Lead to Refusals",
    excerpt:
      "Most visa refusals trace back to a handful of avoidable errors. Here are seven to check before you submit.",
    content: `Visa decisions rest with the embassy, but many refusals come from mistakes in the application itself. Check these before you submit.

## 1. Inconsistent information

Dates, employer names and addresses must match across your form, your bank statements and your supporting letters. Even small differences invite doubt.

## 2. Weak proof of ties

Embassies want to see that you have reasons to return home: a job, a business, family or property. Include clear evidence such as an employment letter and business registration.

## 3. Unexplained funds

A large deposit shortly before applying draws questions. Show a steady bank history and be ready to explain the source of your funds.

## 4. An unclear travel purpose

Your itinerary, hotel booking and invitation letter should tell one clear story. A vague plan reads as a risk.

## 5. Late or incomplete documents

Missing pages, expired photographs and unsigned forms cause delays and refusals. Use a checklist and review every page.

## 6. Applying without a travel history strategy

If this is your first application, choose a realistic destination and trip length. A short, well-documented trip beats an ambitious one.

## 7. Using unreliable agents

Never pay anyone who promises a guaranteed visa. No agent can guarantee an outcome. Choose an agency that is registered, transparent and willing to review your file honestly.

If you want a second pair of eyes on your documents before you apply, our visa team is happy to help.`,
  },
  {
    slug: "how-to-find-cheaper-flights-from-nigeria",
    title: "How to Find Cheaper Flights from Nigeria",
    excerpt:
      "Flexible dates, smart connections and early booking can cut your fare. Here is how experienced travellers do it.",
    content: `Flight prices swing widely, but a few habits reliably lower what you pay.

## Be flexible by a day or two

Fares often differ noticeably between days of the week. Midweek departures tend to cost less than Friday and Sunday flights. Compare a few dates before you commit.

## Book early for peak seasons

Ramadan, December and the long school holidays fill up fast. For these periods, book as early as your plans allow.

## Consider a connection

A one-stop route through a hub such as Addis Ababa, Doha, Istanbul or Cairo can cost less than a direct flight. Check that the layover is long enough to connect comfortably and that your bags are checked through.

## Check baggage and change rules

The cheapest fare can come with strict baggage limits or high change fees. Compare the total cost, not just the ticket price.

## Use an agent who compares for you

A good agent checks several airlines and fare types at once and can rebook you if your plans change. Send us your route and dates and we will come back with the best options.

*Fares change by the minute. Any price you see is valid only at the moment it is quoted.*`,
  },
];

export function seedContent(): InStatement[] {
  const stmts: InStatement[] = [];
  services.forEach((s, i) => {
    stmts.push({
      sql: "INSERT INTO services (slug,title,summary,description,icon,price_from,sort,published) VALUES (?,?,?,?,?,?,?,1)",
      args: [s.slug, s.title, s.summary, s.description, s.icon, s.price_from, i],
    });
  });
  destinations.forEach((d, i) => {
    stmts.push({
      sql: "INSERT INTO destinations (slug,city,country,iata,region,summary,tag,sort,published) VALUES (?,?,?,?,?,?,?,?,1)",
      args: [d[0], d[1], d[2], d[3], d[4], d[5], d[6], i],
    });
  });
  const base = Date.parse("2026-12-01T09:00:00Z");
  posts.forEach((p, i) => {
    const when = new Date(base + i * 86400000 * 3).toISOString();
    stmts.push({
      sql: "INSERT INTO posts (slug,title,excerpt,content,published,published_at) VALUES (?,?,?,?,1,?)",
      args: [p.slug, p.title, p.excerpt, p.content, when],
    });
  });
  return stmts;
}
