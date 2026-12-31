# DFD Travels & Tours website

Next.js 15 (App Router) + TypeScript + Tailwind, with a libSQL/SQLite database, cookie-session auth and a built-in admin panel.

## Run locally
```bash
npm install
cp .env.example .env.local     # then edit the values
npm run dev                    # http://localhost:3000
```
On first start the database is created and seeded with services, destinations, three blog posts and one admin account (`ADMIN_EMAIL` / `ADMIN_PASSWORD`). **Change that password after first login.**

## What is included
| Area | Where |
|---|---|
| Public pages: Home, About, Services (+detail), Destinations (+detail), Flights, Blog (+post), Contact | `src/app` |
| Accounts: register, sign in, profile, change password, my bookings | `/register`, `/login`, `/account` |
| Admin panel: dashboard, flight bookings, enquiries, blog, services, destinations, users | `/admin` (admin role only) |
| SEO: per-page metadata, canonical URLs, Open Graph, sitemap.xml, robots.txt, web manifest | `src/lib/seo.ts`, `src/app/sitemap.ts` |
| Structured data (JSON-LD): TravelAgency, WebSite, WebPage/AboutPage/ContactPage/CollectionPage, BreadcrumbList, FAQPage, Service, ItemList, TouristDestination, Blog/BlogPosting | `src/lib/jsonld.ts` |
| Brand + contact details (single source of truth) | `src/lib/site.ts` |

## Flights
`src/lib/flights.ts` has two providers:
- **Demo (default):** indicative Naira fares so search and booking can be used and tested. Bookings are *requests*; staff confirm the live fare, then ticket.
- **Duffel (live):** set `DUFFEL_ACCESS_TOKEN`. The adapter is written but has not been run against a real Duffel account; test it in Duffel's sandbox first. Payments (e.g. Paystack) are not wired yet.

## Deploy (Vercel + Turso)
SQLite files do not persist on Vercel, so use Turso (hosted libSQL):
1. Create a Turso database; copy its URL and an auth token.
2. In Vercel set: `NEXT_PUBLIC_SITE_URL` (the real https domain), `AUTH_SECRET` (`openssl rand -base64 48`), `ADMIN_EMAIL`, `ADMIN_PASSWORD`. For the database, either connect the Turso integration (it provides `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`, which the app reads automatically) or set `DATABASE_URL` (`libsql://…`) and `DATABASE_AUTH_TOKEN` yourself. In production the first admin account is only created when `ADMIN_EMAIL` and `ADMIN_PASSWORD` are both set.
3. Deploy. Tables and seed data are created on first request.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console.

## Before launch checklist
- Confirm the RC number (logo and business card differ) and add it to `src/lib/site.ts`.
- Confirm Umrah and visa prices, then set the price label on each service in `/admin/services`.
- Replace gradient destination tiles and blog covers with real photography (admin has image URL fields).
- Review the three seeded blog posts before publishing.
- Connect an email provider (e.g. Resend) so staff are notified of new bookings and enquiries.
- Add Google Business Profile for the Kano and Abuja offices.
