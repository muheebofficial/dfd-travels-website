import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, DestinationCard, PageHero } from "@/components/ui";
import { destinationSchema } from "@/lib/jsonld";
import { getDestination, getDestinations } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getDestinations()).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = await getDestination(slug);
  if (!d) return {};
  return pageMeta({
    title: `Flights & Travel to ${d.city}, ${d.country}`,
    description: `${d.summary} Book flights, visas and packages to ${d.city} with DFD Travels & Tours.`,
    path: `/destinations/${d.slug}`,
  });
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [d, all] = await Promise.all([getDestination(slug), getDestinations()]);
  if (!d) notFound();
  const related = all.filter((x) => x.id !== d.id && x.region === d.region).slice(0, 4);
  const searchHref = `/flights?from=LOS&to=${d.iata}`;

  return (
    <>
      <JsonLd data={destinationSchema(d)} />
      <PageHero
        eyebrow={`${d.country} · ${d.iata}`}
        title={`Travel to ${d.city}`}
        intro={d.summary}
        crumbs={[{ name: "Destinations", path: "/destinations" }, { name: d.city, path: `/destinations/${d.slug}` }]}
      />
      <section className="container-x mt-16 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold">Plan your trip to {d.city}</h2>
          <p className="prose-dfd mt-4">
            Whether you are travelling for work, family, worship or leisure, we can arrange your flights to {d.city} ({d.iata}) and help with the documents you need. Search routes from Lagos, Abuja or Kano, or message us and we will quote the best option for your dates.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={searchHref} className="btn btn-gold"><Icon name="plane" className="h-4 w-4" /> Search flights to {d.iata}</Link>
            <Link href="/services/visa-assistance" className="btn btn-ghost">Visa assistance</Link>
          </div>
        </div>
        <aside className="card p-7">
          <h2 className="text-xl font-semibold">Ask about {d.city}</h2>
          <p className="mt-2 text-sm leading-7 text-navy-600">Fares, visas and packages change often. Message us for an up-to-date quote.</p>
          <a href={whatsappLink(`Hello DFD Travels, I would like a quote for travel to ${d.city}.`)} className="btn btn-gold mt-5 w-full"><WhatsAppIcon className="h-4 w-4" /> WhatsApp us</a>
        </aside>
      </section>
      {related.length > 0 && (
        <section className="container-x mt-20">
          <h2 className="text-2xl font-semibold">More in {d.region}</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{related.map((r, i) => <DestinationCard key={r.id} d={r} i={i + 1} />)}</div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
