import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, ServiceCard } from "@/components/ui";
import { serviceSchema } from "@/lib/jsonld";
import { getService, getServices } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { mdToHtml } from "@/lib/utils";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: s.summary, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [s, all] = await Promise.all([getService(slug), getServices()]);
  if (!s) notFound();
  const others = all.filter((x) => x.id !== s.id).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <PageHero eyebrow="Service" title={s.title} intro={s.summary} crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} />

      <section className="container-x mt-16 grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="prose-dfd" dangerouslySetInnerHTML={{ __html: mdToHtml(s.description) }} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Clear costs before you pay", "Dedicated point of contact", "Document checks and guidance", "Support before and during travel"].map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-xl bg-navy-50 px-4 py-3 text-sm font-medium text-navy-800"><Icon name="check" className="h-4 w-4 text-gold-600" />{t}</li>
            ))}
          </ul>
        </div>
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-7">
            <h2 className="text-xl font-semibold">Get started</h2>
            <p className="mt-2 text-sm leading-7 text-navy-600">{s.price_from ? `${s.price_from}. ` : ""}Tell us what you need and we will send a clear quote.</p>
            <div className="mt-5 grid gap-3">
              <a href={whatsappLink(`Hello DFD Travels, I would like to know more about: ${s.title}.`)} className="btn btn-gold"><WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp</a>
              <Link href={`/contact?service=${encodeURIComponent(s.title)}`} className="btn btn-ghost">Send an enquiry</Link>
            </div>
          </div>
        </aside>
      </section>

      <section className="container-x mt-20">
        <h2 className="text-2xl font-semibold">Other services</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">{others.map((o) => <ServiceCard key={o.id} s={o} />)}</div>
      </section>
      <CtaBand />
    </>
  );
}
