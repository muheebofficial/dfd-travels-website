import Link from "next/link";
import Image from "next/image";
import { Icon, InstagramIcon, WhatsAppIcon } from "./Icon";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-navy-950 text-navy-100">
      <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600" />
      <Image src="/brand/logo-512.png" alt="" width={520} height={520} className="pointer-events-none absolute -bottom-32 -right-24 w-[420px] opacity-[0.05]" aria-hidden="true" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <Image src="/brand/logo-96.png" alt="DFD Travels & Tours seal" width={64} height={64} className="rounded-full ring-1 ring-gold-400/50" />
            <div>
              <p className="font-display text-xl font-bold text-white">DFD <span className="text-gold-400">TRAVELS</span></p>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-navy-300">&amp; Tours · Nig. Ltd.</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-navy-200">
            Flights, Umrah, visas and tours handled by people you can trust. <em className="not-italic text-gold-300">{site.tagline}.</em>
          </p>
          <div className="mt-6 flex gap-3">
            <a href={site.whatsapp} aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:border-gold-400 hover:text-gold-300"><WhatsAppIcon /></a>
            <a href={site.instagram} aria-label="Instagram" rel="noopener" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:border-gold-400 hover:text-gold-300"><InstagramIcon /></a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:border-gold-400 hover:text-gold-300"><Icon name="mail" /></a>
          </div>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-gold-300">{n.label}</Link></li>
            ))}
            <li><Link href="/login" className="hover:text-gold-300">Sign in</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Our offices</h2>
          <ul className="mt-5 space-y-5 text-sm">
            {site.offices.map((o) => (
              <li key={o.id} className="flex gap-3">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <address className="not-italic leading-6">
                  <span className="block font-semibold text-white">{o.name}</span>
                  {o.street}, {o.locality}
                  <br />
                  {o.region}
                </address>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Talk to us</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li><a href={`tel:${site.phone}`} className="flex items-center gap-3 hover:text-gold-300"><Icon name="phone" className="h-4 w-4 text-gold-400" />{site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-gold-300"><Icon name="mail" className="h-4 w-4 shrink-0 text-gold-400" />{site.email}</a></li>
            <li><a href={site.whatsapp} className="btn btn-gold mt-2 !py-2.5"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-300 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name} All rights reserved.</p>
          <p>Built for travellers who want to go with confidence.</p>
          <p>Designed by <a href="https://www.correctmarketer.com.ng/services/best-web-development-company-in-lagos-nigeria" target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "underline" }}>Correct Marketer NG</a></p>
        </div>
      </div>
    </footer>
  );
}
