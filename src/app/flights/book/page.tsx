import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { bookingAction } from "@/app/actions";
import { ActionForm, Field } from "@/components/ActionForm";
import { Icon } from "@/components/Icon";
import { airportByCode } from "@/lib/airports";
import { requireUser } from "@/lib/auth";
import { money, fmtDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Complete your booking request", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type SP = Record<string, string | undefined>;

export default async function BookPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const qs = new URLSearchParams(Object.entries(sp).filter(([, v]) => v) as [string, string][]).toString();
  const user = await requireUser(`/flights/book?${qs}`);

  const a = airportByCode(sp.from || "");
  const b = airportByCode(sp.to || "");
  const adults = Math.min(9, Math.max(1, Number(sp.adults) || 1));
  if (!a || !b || !sp.date) redirect("/flights");
  const price = Number(sp.price) || null;

  return (
    <section className="container-x py-12">
      <h1 className="text-3xl font-semibold">Complete your booking request</h1>
      <p className="mt-2 max-w-2xl text-navy-600">Nothing is charged now. Our team confirms the live fare and availability with you, then shares payment details.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <div className="card p-7 sm:p-9 lg:col-span-3">
          <ActionForm action={bookingAction} submitLabel="Submit booking request" pendingLabel="Submitting…">
            {["from", "to", "date", "returnDate", "adults", "cabin", "airline", "departTime", "price", "currency", "via"].map((k) =>
              sp[k] ? <input key={k} type="hidden" name={k} value={sp[k]} /> : null,
            )}
            <h2 className="text-xl font-semibold">Traveller details</h2>
            <p className="-mt-2 text-sm text-navy-500">Enter names exactly as they appear on each passport.</p>
            {Array.from({ length: adults }, (_, i) => (
              <Field key={i} label={`Traveller ${i + 1} full name`} name={`passenger${i + 1}`} required defaultValue={i === 0 ? user.name : ""} autoComplete={i === 0 ? "name" : "off"} />
            ))}
            <Field label="Phone / WhatsApp" name="phone" type="tel" required defaultValue={user.phone} autoComplete="tel" help="We will use this number to confirm your fare." />
            <div>
              <label htmlFor="notes" className="label">Notes <span className="font-normal normal-case text-navy-400">(optional)</span></label>
              <textarea id="notes" name="notes" rows={3} className="input" placeholder="Baggage, meal or seat requests, flexible dates…" maxLength={500} />
            </div>
          </ActionForm>
        </div>

        <aside className="lg:col-span-2">
          <div className="card sticky top-32 overflow-hidden">
            <div className="hero-bg p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Your trip</p>
              <p className="mt-2 font-display text-2xl font-semibold">{a.city} → {b.city}</p>
              <p className="text-sm text-navy-200">{a.code} to {b.code}</p>
            </div>
            <dl className="divide-y divide-navy-100 p-6 text-sm">
              {[
                ["Departure", `${fmtDate(sp.date)}${sp.departTime ? ` · ${sp.departTime}` : ""}`],
                ...(sp.returnDate ? [["Return", fmtDate(sp.returnDate)]] : []),
                ["Airline", sp.airline || "Best available"],
                ...(sp.via ? [["Connection", `Via ${sp.via}`]] : []),
                ["Travellers", `${adults} adult${adults > 1 ? "s" : ""}`],
                ["Cabin", (sp.cabin || "economy").replace(/^./, (c) => c.toUpperCase())],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3"><dt className="text-navy-500">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
              ))}
              <div className="flex justify-between gap-4 pt-4">
                <dt className="font-semibold">{sp.source === "demo" ? "Indicative total" : "Total"}</dt>
                <dd className="font-display text-xl font-bold text-navy-800">{money(price, sp.currency || "NGN")}</dd>
              </div>
            </dl>
            <p className="mx-6 mb-6 flex gap-2 rounded-xl bg-gold-50 p-4 text-xs leading-5 text-navy-700">
              <Icon name="shield" className="h-4 w-4 shrink-0 text-gold-600" />
              {sp.source === "demo" ? "This fare is a guide. The final price is confirmed by our team before you pay." : "Fare shown at time of search. Availability is confirmed before payment."}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
