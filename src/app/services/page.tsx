import { JsonLd } from "@/components/JsonLd";
import { CtaBand, Faq, PageHero, SectionHead, ServiceCard } from "@/components/ui";
import { faqPage, serviceList, webPage } from "@/lib/jsonld";
import { getServices } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Travel Services: Flights, Umrah, Visas & Tours",
  description:
    "Flight tickets, Umrah packages, visa assistance, work visa placement, business trips and holiday tours from DFD Travels & Tours in Kano and Abuja.",
  path: "/services",
});

const faqs = [
  { q: "Can I get a quote before I commit?", a: "Yes. Send us your route, dates or package interest and we will reply with clear costs before you pay anything." },
  { q: "Do you guarantee visa approval?", a: "No agent can. Visa decisions belong to the embassy. We help you prepare a complete, accurate application and advise you honestly." },
  { q: "Can you arrange travel for a group or family?", a: "Yes. We handle group bookings for families, pilgrims and company teams, with one point of contact for everyone." },
];

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <JsonLd data={[webPage("CollectionPage", "Travel services", "/services", "Services offered by DFD Travels & Tours"), serviceList(services), faqPage(faqs)]} />
      <PageHero
        eyebrow="Our services"
        title="Every kind of journey, handled with care"
        intro="Choose a service to see what is included, or tell us what you need and we will put the right package together."
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      <section className="container-x mt-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.id} s={s} />)}
        </div>
      </section>
      <section className="container-x mt-24 max-w-4xl">
        <SectionHead eyebrow="Good to know" title="Common questions about our services" center />
        <div className="mt-10"><Faq items={faqs} /></div>
      </section>
      <CtaBand />
    </>
  );
}
