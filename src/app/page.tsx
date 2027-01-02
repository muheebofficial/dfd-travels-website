import Link from "next/link";
import { FlightSearchForm } from "@/components/FlightSearchForm";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Seal } from "@/components/Logo";
import { CtaBand, DestinationCard, Faq, PostCard, SectionHead, ServiceCard } from "@/components/ui";
import { faqPage, serviceList, webPage } from "@/lib/jsonld";
import { getDestinations, getPosts, getServices } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "DFD Travels & Tours | Flights, Umrah & Visa Assistance in Nigeria",
  description:
    "Book flights, Umrah packages and holiday tours, and get visa support from DFD Travels & Tours, a trusted Nigerian travel agency with offices in Kano and Abuja.",
  path: "/",
});

const homeFaqs = [
  {
    q: "How do I book a flight with DFD Travels?",
    a: "Search your route on our flights page, choose the option you like and submit a booking request. Our team confirms the live fare and seat availability with you, then shares payment details and issues your ticket.",
  },
  {
    q: "Do you handle visa applications?",
    a: "Yes. We guide you through the document checklist, review your file and help with appointments for visit, tourist and work visas. The final decision always rests with the embassy, and we will be honest about your chances before you apply.",
  },
  {
    q: "What do your Umrah packages include?",
    a: "Packages typically cover the Umrah visa, flights, accommodation in Makkah and Madinah, ground transport and guided support. Inclusions vary by tier, so ask us for the current Economy and Luxury details.",
  },
  {
    q: "Where are your offices?",
    a: "Our head office is at 6 Bompai Road, Kano, and our Abuja branch is at No. 7 Aminu Kano Way, FCT. You can also reach us on WhatsApp or by phone on +234 806 944 1413.",
  },
  {
    q: "How will I know a payment request is genuine?",
    a: "Payment details are only shared by our team after you submit a request, through our official phone, WhatsApp and email on this site. If someone else asks you to pay on our behalf, please contact us first.",
  },
];

const steps = [
  { n: "01", t: "Tell us your plan", d: "Search flights online, or send us your destination, dates and budget by WhatsApp, phone or the contact form." },
  { n: "02", t: "Get clear options", d: "We come back with honest fares, package details and visa requirements, with no hidden charges." },
  { n: "03", t: "Confirm and pay", d: "Approve the option you like. We confirm the live fare and send payment details directly." },
  { n: "04", t: "Travel with confidence", d: "Receive your tickets, documents and pre-departure briefing, and call us any time on the road." },
];

export default async function HomePage() {
  const [services, destinations, posts] = await Promise.all([getServices(), getDestinations(), getPosts(3)]);

  return (
    <>
      <JsonLd data={[webPage("WebPage", "DFD Travels & Tours", "/", site.description), faqPage(homeFaqs), serviceList(services)]} />

      {/* Hero */}
      <section className="hero-bg relative overflow-hidden text-white">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] md:block">
          <div className="absolute inset-0 diag-navy -scale-x-100 bg-gradient-to-b from-navy-600/30 to-transparent" />
          <Seal size={560} className="absolute -right-20 top-1/2 w-[520px] -translate-y-1/2 opacity-[0.16] mix-blend-luminosity" />
        </div>
        <div className="pointer-events-none absolute -left-16 bottom-0 hidden h-40 w-72 skew-x-[-24deg] bg-gold-500/25 md:block" />

        <div className="container-x relative pb-28 pt-16 sm:pt-24">
          <p className="eyebrow !text-gold-300 before:!bg-gold-300">Kano · Abuja · The world</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Travel the world with people you can <span className="italic text-gold-300">trust.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-navy-100">
            Flights, Umrah packages, visa support and holiday tours, handled start to finish by a Nigerian agency that puts honesty first.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className="btn btn-gold">Explore our services <Icon name="arrow" className="h-4 w-4" /></Link>
            <Link href="/contact" className="btn btn-ghost-light">Talk to an advisor</Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-navy-100">
            {["Offices in Kano & Abuja", "Umrah & visa specialists", "Honest, upfront pricing"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-gold-300" />{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Flight search card */}
      <section className="container-x relative z-10 -mt-16">
        <div className="card border-gold-200/60 p-6 shadow-[0_24px_60px_-20px_rgba(8,23,53,.35)] sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800 text-gold-300"><Icon name="plane" /></span>
            <div>
              <h2 className="text-xl font-semibold">Find your flight</h2>
              <p className="text-sm text-navy-500">Compare routes and request your seat in minutes.</p>
            </div>
          </div>
          <FlightSearchForm />
        </div>
      </section>

      {/* Services */}
      <section className="container-x mt-24">
        <SectionHead eyebrow="What we do" title="Everything for your journey, under one roof" intro="From a single ticket to a full Umrah package, our team handles the details so you can focus on the trip." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.id} s={s} />)}
        </div>
      </section>

      {/* Destinations */}
      <section className="mt-24 bg-navy-50/60 py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHead eyebrow="Destinations" title="Where would you like to go?" />
            <Link href="/destinations" className="btn btn-ghost self-start sm:self-auto">All destinations <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {destinations.slice(0, 8).map((d, i) => <DestinationCard key={d.id} d={d} i={i} />)}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-x mt-24">
        <SectionHead eyebrow="How it works" title="Simple from first message to take-off" center />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-navy-100 bg-white p-7">
              <span className="font-display text-5xl font-bold text-gold-300">{s.n}</span>
              <h3 className="mt-3 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-7 text-navy-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Why us */}
      <section className="container-x mt-24">
        <div className="hero-bg grid gap-10 overflow-hidden rounded-3xl p-8 text-white sm:p-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow !text-gold-300 before:!bg-gold-300">Why DFD Travels</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Built on trust, run with care</h2>
            <p className="mt-4 leading-8 text-navy-100">
              Our seal carries a promise: <em className="text-gold-300">“In God we trust.”</em> We treat every booking as a responsibility, explain every cost upfront and stay reachable until you are home.
            </p>
            <Link href="/about" className="btn btn-gold mt-8">About our company</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ["shield", "Transparent pricing", "No surprise fees. You see the full cost before you commit."],
              ["clock", "Responsive support", "Reach us by phone, WhatsApp or email, before and during your trip."],
              ["passport", "Visa know-how", "Document checks that help you apply with confidence."],
              ["pin", "Two Nigerian offices", "Walk in at our Kano head office or Abuja branch."],
            ].map(([ic, t, d]) => (
              <li key={t} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <Icon name={ic} className="h-6 w-6 text-gold-300" />
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-6 text-navy-100">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Blog */}
      {posts.length > 0 && (
        <section className="container-x mt-24">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHead eyebrow="Travel guides" title="Advice before you go" />
            <Link href="/blog" className="btn btn-ghost self-start sm:self-auto">All articles <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((p) => <div key={p.id} className="relative"><PostCard p={p} /></div>)}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="container-x mt-24 max-w-4xl">
        <SectionHead eyebrow="FAQ" title="Questions travellers ask us" center />
        <div className="mt-10"><Faq items={homeFaqs} /></div>
      </section>

      <CtaBand />
    </>
  );
}
