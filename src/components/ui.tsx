import Image from "next/image";
import Link from "next/link";
import { Icon, WhatsAppIcon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { breadcrumbs } from "@/lib/jsonld";
import { fmtDate, readingMinutes } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { destinationPhoto } from "@/lib/destination-photos";
import type { Destination, Post, Service } from "@/lib/db";

export function PageHero({
  eyebrow, title, intro, crumbs, children,
}: {
  eyebrow?: string; title: string; intro?: string; crumbs: { name: string; path: string }[]; children?: React.ReactNode;
}) {
  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, ...crumbs])} />
      <div className="pointer-events-none absolute -right-24 top-0 h-full w-1/2 skew-x-[-18deg] bg-gradient-to-b from-gold-500/25 via-transparent to-sky-brand/10" />
      <div className="container-x relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy-200">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-gold-300">Home</Link></li>
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? <span aria-current="page" className="text-gold-300">{c.name}</span> : <Link href={c.path} className="hover:text-gold-300">{c.name}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow !text-gold-300 before:!bg-gold-300">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-8 text-navy-100">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-8 text-navy-600">{intro}</p>}
    </div>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={`/services/${s.slug}`} className="card group relative flex h-full flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-gold-300">
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-500 to-gold-300 transition duration-300 group-hover:scale-x-100" />
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-gold-300 shadow-md"><Icon name={s.icon} className="h-6 w-6" /></span>
      <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-7 text-navy-600">{s.summary}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-700 group-hover:text-gold-600">
        {s.price_from ? s.price_from : "Learn more"} <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

const tones = [
  "from-navy-800 to-navy-600", "from-navy-900 to-navy-700", "from-gold-700 to-gold-500",
  "from-navy-700 to-sky-700", "from-navy-950 to-navy-700", "from-gold-800 to-navy-800",
];
export function DestinationCard({ d, i = 0 }: { d: Destination; i?: number }) {
  const photo = destinationPhoto(d);
  return (
    <Link href={`/destinations/${d.slug}`} className="group relative block overflow-hidden rounded-2xl shadow-card transition duration-300 hover:-translate-y-1">
      <div className={`relative aspect-[4/5] bg-gradient-to-br ${tones[i % tones.length]} p-6 text-white`}>
        {photo && (
          <>
            <Image src={photo} alt={`${d.city}, ${d.country}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/45 to-navy-900/10" />
          </>
        )}
        {d.tag && <span className="relative inline-block rounded-full bg-white/15 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider backdrop-blur">{d.tag}</span>}
        <div className="absolute inset-x-6 bottom-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-200">{d.country}</p>
          <h3 className="mt-1 text-2xl font-semibold">{d.city}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/80">{d.summary}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-200">Fly to {d.iata} <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
        </div>
      </div>
    </Link>
  );
}

export function PostCard({ p }: { p: Post }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1">
      <div className="relative flex aspect-[16/9] items-end bg-gradient-to-br from-navy-800 via-navy-700 to-gold-600 p-5">
        <span aria-hidden="true" className="absolute right-4 top-3 font-display text-7xl font-bold text-white/10">“</span>
        <span className="rounded-full bg-white/15 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-white backdrop-blur">Travel guide</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-navy-500">
          <time dateTime={p.published_at || p.created_at}>{fmtDate(p.published_at || p.created_at)}</time> · {readingMinutes(p.content)} min read
        </p>
        <h3 className="mt-2 text-xl font-semibold leading-snug"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0 hover:text-navy-600">{p.title}</Link></h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-navy-600">{p.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-600">Read article <Icon name="arrow" className="h-4 w-4" /></span>
      </div>
    </article>
  );
}

export function CtaBand({ title = "Ready to travel with people you can trust?", text = "Tell us where you want to go. We will reply with clear options and honest advice." }: { title?: string; text?: string }) {
  return (
    <section className="container-x mt-24">
      <div className="hero-bg relative overflow-hidden rounded-3xl px-8 py-14 text-center text-white sm:px-14">
        <div className="pointer-events-none absolute -left-10 top-0 h-full w-40 skew-x-[-18deg] bg-gold-500/20" />
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-navy-100">{text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={whatsappLink("Hello DFD Travels, I would like to make an enquiry.")} className="btn btn-gold"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</a>
          <Link href="/contact" className="btn btn-ghost-light">Send an enquiry</Link>
          <a href={`tel:${site.phone}`} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {site.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white">
      {items.map((f) => (
        <details key={f.q} className="group p-6 open:bg-navy-50/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy-200 text-gold-600 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-7 text-navy-700">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
