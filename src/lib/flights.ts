import { airportByCode, distanceKm, type Airport } from "./airports";

export type Cabin = "economy" | "premium" | "business";

export type FlightQuery = {
  from: string;
  to: string;
  date: string; // YYYY-MM-DD
  returnDate?: string;
  adults: number;
  cabin: Cabin;
};

export type FlightOffer = {
  id: string;
  airline: string;
  from: string;
  to: string;
  departTime: string; // HH:MM
  arriveTime?: string;
  durationMin: number;
  stops: number;
  via?: string;
  price: number; // total for all passengers
  currency: string;
  cabin: Cabin;
  source: "demo" | "duffel";
};

export type FlightResult = { offers: FlightOffer[]; source: "demo" | "duffel"; note?: string };

const cabinMult: Record<Cabin, number> = { economy: 1, premium: 1.7, business: 3.1 };

// ---------- Demo provider ----------
// Deterministic, clearly-labelled indicative fares used until a live flight API
// is connected. They exist so the search and booking flow can be used and tested.

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const carriers = {
  domestic: ["Air Peace", "Ibom Air", "Overland Airways"],
  gulf: ["Emirates", "Qatar Airways", "Saudia", "Turkish Airlines", "Ethiopian Airlines", "EgyptAir"],
  africa: ["Ethiopian Airlines", "Kenya Airways", "Royal Air Maroc", "EgyptAir", "Air Peace", "ASKY"],
  europe: ["Turkish Airlines", "British Airways", "Lufthansa", "KLM", "Air France", "Ethiopian Airlines"],
  asia: ["Emirates", "Qatar Airways", "Ethiopian Airlines", "Turkish Airlines"],
  america: ["Delta", "United", "Air France", "Ethiopian Airlines"],
};
const hubFor: Record<string, [string, string]> = {
  Emirates: ["DXB", "Dubai"], "Qatar Airways": ["DOH", "Doha"], Saudia: ["JED", "Jeddah"],
  "Turkish Airlines": ["IST", "Istanbul"], "Ethiopian Airlines": ["ADD", "Addis Ababa"], EgyptAir: ["CAI", "Cairo"],
  "Kenya Airways": ["NBO", "Nairobi"], "Royal Air Maroc": ["CMN", "Casablanca"], ASKY: ["LFW", "Lomé"],
  "British Airways": ["LHR", "London"], Lufthansa: ["FRA", "Frankfurt"], KLM: ["AMS", "Amsterdam"],
  "Air France": ["CDG", "Paris"], Delta: ["JFK", "New York"], United: ["JFK", "New York"],
};

function poolFor(a: Airport, b: Airport) {
  if (a.region === "NG" && b.region === "NG") return carriers.domestic;
  const far = a.region === "NG" ? b : a;
  if (far.region === "ME") return carriers.gulf;
  if (far.region === "AF") return carriers.africa;
  if (far.region === "EU") return carriers.europe;
  if (far.region === "AS") return carriers.asia;
  return carriers.america;
}

function demoSearch(q: FlightQuery, a: Airport, b: Airport): FlightResult {
  const rnd = mulberry32(hash(`${q.from}${q.to}${q.date}${q.cabin}`));
  const km = distanceKm(a, b);
  const domestic = a.region === "NG" && b.region === "NG";
  const pool = poolFor(a, b);
  const count = Math.min(6, Math.max(3, pool.length));
  const offers: FlightOffer[] = [];
  const used = new Set<string>();

  for (let i = 0; i < count; i++) {
    const airline = pool[Math.floor(rnd() * pool.length)];
    if (used.has(airline) && used.size < pool.length) { i--; continue; }
    used.add(airline);
    const hub = hubFor[airline];
    const oneStop = !domestic && km > 2500 && hub && rnd() > 0.45 && hub[0] !== q.to;
    const flightKm = km * (oneStop ? 1.18 : 1);
    const cruise = 790; // km/h
    const duration = Math.round((flightKm / cruise) * 60 + 40 + (oneStop ? 90 + Math.floor(rnd() * 150) : 0));
    const hour = [5, 7, 9, 11, 13, 15, 18, 21, 23][Math.floor(rnd() * 9)];
    const minute = [0, 10, 25, 35, 45, 55][Math.floor(rnd() * 6)];
    // Rough Naira fares. Indicative only.
    const per = (domestic ? 52000 + km * 55 : 110000 + km * 62) * cabinMult[q.cabin] * (0.82 + rnd() * 0.5) * (oneStop ? 0.88 : 1);
    const unit = Math.round(per / 1000) * 1000;
    const rt = q.returnDate ? 1.9 : 1;
    offers.push({
      id: `demo-${q.from}-${q.to}-${q.date}-${i}`,
      airline,
      from: q.from,
      to: q.to,
      departTime: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
      durationMin: duration,
      stops: oneStop ? 1 : 0,
      via: oneStop ? hub![1] : undefined,
      price: Math.round(unit * rt) * q.adults,
      currency: "NGN",
      cabin: q.cabin,
      source: "demo",
    });
  }
  offers.sort((x, y) => x.price - y.price);
  return {
    offers,
    source: "demo",
    note: "Indicative fares for planning. Our team confirms the live fare, baggage rules and seat availability before you pay anything.",
  };
}

// ---------- Duffel provider (live) ----------
// Activated by setting DUFFEL_ACCESS_TOKEN. This adapter has not yet been run
// against a real Duffel account; test it in Duffel's sandbox before launch.

async function duffelSearch(q: FlightQuery): Promise<FlightResult> {
  const token = process.env.DUFFEL_ACCESS_TOKEN!;
  const slices = [{ origin: q.from, destination: q.to, departure_date: q.date }];
  if (q.returnDate) slices.push({ origin: q.to, destination: q.from, departure_date: q.returnDate });
  const res = await fetch("https://api.duffel.com/air/offer_requests?return_offers=true&supplier_timeout=12000", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Duffel-Version": "v2",
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      data: {
        slices,
        passengers: Array.from({ length: q.adults }, () => ({ type: "adult" })),
        cabin_class: q.cabin === "premium" ? "premium_economy" : q.cabin,
      },
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Duffel ${res.status}`);
  const json = await res.json();
  type DuffelSeg = { departing_at: string; arriving_at: string; destination: { iata_code: string; city_name?: string } };
  type DuffelOffer = {
    id: string; total_amount: string; total_currency: string; owner: { name: string };
    slices: { duration: string; segments: DuffelSeg[] }[];
  };
  const offers: FlightOffer[] = (json.data.offers as DuffelOffer[]).slice(0, 20).map((o) => {
    const s = o.slices[0];
    const first = s.segments[0];
    const last = s.segments[s.segments.length - 1];
    const m = /PT(?:(\d+)H)?(?:(\d+)M)?/.exec(s.duration);
    const mins = (Number(m?.[1] || 0) * 60) + Number(m?.[2] || 0);
    return {
      id: o.id,
      airline: o.owner.name,
      from: q.from,
      to: q.to,
      departTime: first.departing_at.slice(11, 16),
      arriveTime: last.arriving_at.slice(11, 16),
      durationMin: mins,
      stops: s.segments.length - 1,
      via: s.segments.length > 1 ? s.segments[0].destination.city_name || s.segments[0].destination.iata_code : undefined,
      price: Math.round(Number(o.total_amount)),
      currency: o.total_currency,
      cabin: q.cabin,
      source: "duffel" as const,
    };
  });
  offers.sort((x, y) => x.price - y.price);
  return { offers, source: "duffel" };
}

export async function searchFlights(q: FlightQuery): Promise<FlightResult> {
  const a = airportByCode(q.from);
  const b = airportByCode(q.to);
  if (!a || !b) return { offers: [], source: "demo" };
  if (process.env.DUFFEL_ACCESS_TOKEN) {
    try {
      return await duffelSearch(q);
    } catch (e) {
      console.error("Duffel search failed, using indicative fares", e);
    }
  }
  return demoSearch(q, a, b);
}

export function fmtDuration(min: number) {
  return `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m`;
}
