import Link from "next/link";
import type { Metadata } from "next";
import { FlightSearchForm } from "@/components/FlightSearchForm";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui";
import { airportByCode } from "@/lib/airports";
import { fmtDuration, searchFlights, type Cabin } from "@/lib/flights";
import { webPage } from "@/lib/jsonld";
import { getDestinations } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { fmtDate, money } from "@/lib/utils";

type SP = { from?: string; to?: string; date?: string; returnDate?: string; adults?: string; cabin?: string };

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const sp = await searchParams;
  return pageMeta({
    title: "Search & Book Flights from Nigeria",
    description: "Search flights from Lagos, Abuja and Kano to Jeddah, Dubai, Doha, London and more, then request your seat with DFD Travels & Tours.",
    path: "/flights",
    noindex: Boolean(sp.date), // result pages are personal searches, keep the main page indexable
  });
}

export default async function FlightsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const from = (sp.from || "").toUpperCase();
  const to = (sp.to || "").toUpperCase();
  const adults = Math.min(9, Math.max(1, Number(sp.adults) || 1));
  const cabin = (["economy", "premium", "business"].includes(sp.cabin || "") ? sp.cabin : "economy") as Cabin;
  const today = new Date().toISOString().slice(0, 10);
  const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(sp.date || "") && sp.date! >= today;
  const retOk = /^\d{4}-\d{2}-\d{2}$/.test(sp.returnDate || "") && sp.returnDate! >= (sp.date || today);
  const a = airportByCode(from);
  const b = airportByCode(to);

  let error: string | null = null;
  let result = null as Awaited<ReturnType<typeof searchFlights>> | null;
  if (sp.date) {
    if (!a || !b || from === to) error = "Please choose two different airports.";
    else if (!dateOk) error = "Please choose a departure date that is today or later.";
    else result = await searchFlights({ from, to, date: sp.date, returnDate: retOk ? sp.returnDate : undefined, adults, cabin });
  }
  const destinations = result ? [] : await getDestinations();

  return (
    <>
      <JsonLd data={webPage("WebPage", "Flight search", "/flights", "Search flights with DFD Travels & Tours")} />
      <PageHero eyebrow="Flights" title="Search and request your flight" intro="Compare options in seconds. Send a booking request and our team confirms the live fare, then issues your ticket." crumbs={[{ name: "Flights", path: "/flights" }]} />

      <section className="container-x relative z-10 -mt-8">
        <div className="card p-6 sm:p-8">
          <FlightSearchForm defaults={{ from: from || undefined, to: to || undefined, date: sp.date, returnDate: sp.returnDate, adults, cabin }} compact />
        </div>
      </section>

      <section className="container-x mt-12">
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-800">{error}</p>}

        {result && a && b && (
          <>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-semibold">{a.city} <span className="text-gold-500">→</span> {b.city}</h2>
                <p className="text-sm text-navy-500">
                  {fmtDate(sp.date)}{retOk && ` – ${fmtDate(sp.returnDate)}`} · {adults} traveller{adults > 1 ? "s" : ""} · {cabin}{retOk ? " · return" : " · one way"}
                </p>
              </div>
              <p className="text-sm text-navy-500">{result.offers.length} options, lowest price first</p>
            </div>

            {result.note && (
              <p className="mt-5 flex gap-3 rounded-xl border border-gold-200 bg-gold-50 px-5 py-4 text-sm leading-6 text-navy-800">
                <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" /> {result.note}
              </p>
            )}

            <ul className="mt-6 space-y-4">
              {result.offers.map((o) => {
                const qs = new URLSearchParams({
                  from, to, date: sp.date!, adults: String(adults), cabin,
                  airline: o.airline, price: String(o.price), currency: o.currency, source: o.source,
                  ...(o.source === "duffel" ? { departTime: o.departTime } : {}),
                  ...(retOk ? { returnDate: sp.returnDate! } : {}),
                  ...(o.source === "duffel" && o.via ? { via: o.via } : {}),
                });
                return (
                  <li key={o.id} className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-800 text-gold-300"><Icon name="plane" /></span>
                      <div>
                        <p className="font-display text-lg font-semibold">{o.airline}</p>
                        <p className="text-sm text-navy-600">
                          {o.source === "demo"
                            ? `Typical flight time about ${Math.round(o.durationMin / 60)}h · exact times confirmed by our team`
                            : `Departs ${o.departTime} · ${fmtDuration(o.durationMin)} · ${o.stops === 0 ? "Direct" : `${o.stops} stop${o.stops > 1 ? "s" : ""}${o.via ? ` via ${o.via}` : ""}`}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-wider text-navy-500">{o.source === "demo" ? "Indicative total" : "Total"}</p>
                        <p className="font-display text-2xl font-bold text-navy-800">{money(o.price, o.currency)}</p>
                      </div>
                      <Link href={`/flights/book?${qs.toString()}`} className="btn btn-gold">Request this fare</Link>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-sm text-navy-500">Prefer to talk it through? Call <a className="font-semibold text-navy-700 underline decoration-gold-400" href="tel:+2348069441413">+234 806 944 1413</a> or message us on WhatsApp.</p>
          </>
        )}

        {!result && !error && (
          <>
            <h2 className="text-2xl font-semibold">Popular routes from Lagos</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {destinations.slice(0, 12).map((d) => (
                <Link key={d.id} href={`/destinations/${d.slug}`} className="card flex items-center justify-between p-4 transition hover:border-gold-300">
                  <span><span className="block font-semibold">{d.city}</span><span className="text-xs text-navy-500">{d.country}</span></span>
                  <span className="rounded-full bg-navy-800 px-3 py-1 text-xs font-bold tracking-wider text-gold-300">{d.iata}</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
