import { contactAction } from "@/app/actions";
import { ActionForm, Field } from "@/components/ActionForm";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui";
import { webPage } from "@/lib/jsonld";
import { getServices } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Contact DFD Travels & Tours by phone, WhatsApp or email, or visit our offices at 6 Bompai Road, Kano and No. 7 Aminu Kano Way, Abuja.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const services = await getServices();
  return (
    <>
      <JsonLd data={webPage("ContactPage", "Contact DFD Travels & Tours", "/contact", "How to reach DFD Travels & Tours")} />
      <PageHero eyebrow="Contact" title="Let’s plan your journey" intro="Call, message or visit. We usually reply the same day." crumbs={[{ name: "Contact", path: "/contact" }]} />

      <section className="container-x mt-14 grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <a href={`tel:${site.phone}`} className="card flex items-center gap-4 p-5 transition hover:border-gold-300">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-gold-300"><Icon name="phone" /></span>
            <span><span className="block text-xs font-semibold uppercase tracking-wider text-navy-500">Call</span><span className="font-semibold">{site.phoneDisplay}</span></span>
          </a>
          <a href={whatsappLink("Hello DFD Travels, I would like to make an enquiry.")} className="card flex items-center gap-4 p-5 transition hover:border-gold-300">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white"><WhatsAppIcon /></span>
            <span><span className="block text-xs font-semibold uppercase tracking-wider text-navy-500">WhatsApp</span><span className="font-semibold">Chat with us</span></span>
          </a>
          <a href={`mailto:${site.email}`} className="card flex items-center gap-4 p-5 transition hover:border-gold-300">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-gold-300"><Icon name="mail" /></span>
            <span className="min-w-0"><span className="block text-xs font-semibold uppercase tracking-wider text-navy-500">Email</span><span className="block break-all font-semibold">{site.email}</span></span>
          </a>
          {site.offices.map((o) => (
            <div key={o.id} className="card flex items-start gap-4 p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-100 text-gold-700"><Icon name="pin" /></span>
              <address className="not-italic">
                <span className="block text-xs font-semibold uppercase tracking-wider text-navy-500">{o.name}</span>
                <span className="font-semibold">{o.street}, {o.locality}</span>
                <span className="block text-sm text-navy-600">{o.region}</span>
              </address>
            </div>
          ))}
        </div>

        <div className="card p-7 sm:p-9 lg:col-span-3">
          <h2 className="text-2xl font-semibold">Send us a message</h2>
          <p className="mt-1 text-sm text-navy-600">Tell us about your trip and we will respond with options.</p>
          <div className="mt-6">
            <ActionForm action={contactAction} submitLabel="Send message" pendingLabel="Sending…" resetOnOk>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" required autoComplete="name" />
                <Field label="Email" name="email" type="email" required autoComplete="email" />
                <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
                <div>
                  <label htmlFor="service" className="label">Interested in</label>
                  <select id="service" name="service" defaultValue={service || ""} className="input">
                    <option value="">General enquiry</option>
                    {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="label">Your message <span className="text-gold-600">*</span></label>
                <textarea id="message" name="message" required rows={5} minLength={10} className="input" placeholder="Where would you like to go, and when?" />
              </div>
              {/* Honeypot: real visitors never see or fill this */}
              <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            </ActionForm>
          </div>
        </div>
      </section>
    </>
  );
}
