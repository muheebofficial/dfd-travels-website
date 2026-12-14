import Link from "next/link";
import { Logo } from "./Logo";
import { AuthLink } from "./AuthLink";
import { Icon } from "./Icon";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy-950 text-[0.78rem] text-navy-100">
        <div className="container-x flex items-center justify-between gap-4 py-2">
          <p className="hidden sm:block">
            <span className="font-semibold text-gold-300">Umrah, visas &amp; flights</span> · Offices in Kano and Abuja
          </p>
          <div className="flex w-full items-center justify-between gap-5 sm:w-auto sm:justify-end">
            <a href={`tel:${site.phone}`} className="flex items-center gap-1.5 hover:text-gold-300">
              <Icon name="phone" className="h-3.5 w-3.5" /> {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-gold-300">
              <Icon name="mail" className="h-3.5 w-3.5" /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-navy-100/70 bg-white/90 backdrop-blur-md">
        <div className="container-x flex items-center justify-between py-2.5">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-full px-3.5 py-2 text-sm font-medium text-navy-700 transition hover:bg-navy-50 hover:text-navy-900">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <AuthLink className="text-sm font-semibold text-navy-700 hover:text-navy-900" />
            <Link href="/flights" className="btn btn-gold !py-2.5">Book a flight</Link>
          </div>

          {/* Mobile menu: <details> keeps this working without JavaScript */}
          <details className="group relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-navy-100 text-navy-800 [&::-webkit-details-marker]:hidden" aria-label="Open menu">
              <svg viewBox="0 0 24 24" className="h-5 w-5 group-open:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              <svg viewBox="0 0 24 24" className="hidden h-5 w-5 group-open:block" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </summary>
            <div className="absolute right-0 top-14 w-72 rounded-2xl border border-navy-100 bg-white p-3 shadow-card">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-xl px-4 py-3 text-sm font-medium text-navy-800 hover:bg-navy-50">
                  {n.label}
                </Link>
              ))}
              <div className="mt-2 grid gap-2 border-t border-navy-100 pt-3">
                <AuthLink className="btn btn-ghost" />
                <Link href="/flights" className="btn btn-gold">Book a flight</Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
