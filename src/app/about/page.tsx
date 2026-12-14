import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { webPage } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description: "Meet DFD Travels & Tours, a Nigerian travel agency led by Fuad Hassan Jibrin with offices in Kano and Abuja, serving travellers with honesty and care.",
  path: "/about",
});

const values = [
  ["shield", "Integrity", "We say what we can and cannot do, and we never promise visa outcomes that are not ours to give."],
  ["clock", "Reliability", "Deadlines matter in travel. We follow up, confirm in writing and stay reachable."],
  ["user", "Care", "Every traveller, from first-time pilgrims to frequent business flyers, gets patient, personal attention."],
  ["globe", "Reach", "From Kano and Abuja we arrange journeys across Africa, the Gulf, Europe and Asia."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPage("AboutPage", "About DFD Travels & Tours", "/about", "About DFD Travels & Tours Nig. Ltd.")} />
      <PageHero
        eyebrow="About us"
        title="A Nigerian travel agency built on trust"
        intro="DFD Travels & Tours helps individuals, families and businesses travel with confidence, from a single flight ticket to a complete Umrah journey."
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="container-x mt-20 grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Our story" title="Why people choose to travel with us" />
          <div className="prose-dfd mt-6">
            <p>
              {site.name} is a registered Nigerian company serving travellers from our head office in Kano and our branch in Abuja. We built the business around a simple idea: travel is a big commitment of money and trust, so the agency behind it should be easy to reach and honest in everything it says.
            </p>
            <p>
              We arrange flight tickets, Umrah packages, visa support, work visa placement and holiday tours. Whatever the journey, you will deal with a real person who knows your file and answers your calls.
            </p>
            <p>
              Our motto, <em>“In God we trust,”</em> is printed on our seal, and it is how we try to run every booking.
            </p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rotate-3 rounded-3xl bg-gradient-to-br from-gold-200 to-navy-100" />
          <div className="relative flex items-center justify-center rounded-3xl bg-white p-10 shadow-card">
            <Image src="/brand/logo-512.png" alt="DFD Travels & Tours official seal: a camel before a dhow with the motto In God we trust" width={360} height={360} className="w-full" />
          </div>
        </div>
      </section>

      <section className="mt-24 bg-navy-50/60 py-20">
        <div className="container-x">
          <SectionHead eyebrow="Our values" title="What guides our work" center />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([ic, t, d]) => (
              <li key={t} className="card p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-gold-300"><Icon name={ic} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-7 text-navy-600">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x mt-24 grid gap-10 lg:grid-cols-5">
        <div className="card p-8 lg:col-span-2">
          <p className="eyebrow">Leadership</p>
          <h2 className="mt-3 text-2xl font-semibold">{site.ceo}</h2>
          <p className="text-sm font-semibold text-gold-600">Chief Executive Officer · known as “{site.ceoAlias}”</p>
          <p className="mt-4 text-sm leading-7 text-navy-600">
            Leads DFD Travels & Tours and its offices in Kano and Abuja.
          </p>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-semibold">Visit or call us</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {site.offices.map((o) => (
              <div key={o.id} className="rounded-2xl border border-navy-100 p-6">
                <Icon name="pin" className="h-6 w-6 text-gold-500" />
                <h3 className="mt-3 text-lg font-semibold">{o.name}</h3>
                <address className="mt-1 text-sm not-italic leading-7 text-navy-600">{o.street}<br />{o.locality}, {o.region}</address>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
