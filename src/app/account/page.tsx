import type { Metadata } from "next";
import Link from "next/link";
import { cancelBookingAction, changePasswordAction, logoutAction, updateProfileAction } from "@/app/actions";
import { ActionForm, Field } from "@/components/ActionForm";
import { Icon } from "@/components/Icon";
import { StatusBadge } from "@/components/StatusBadge";
import { airportByCode } from "@/lib/airports";
import { requireUser } from "@/lib/auth";
import { query, type Booking } from "@/lib/db";
import { fmtDate, money } from "@/lib/utils";

export const metadata: Metadata = { title: "My account", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ booked?: string }> }) {
  const user = await requireUser();
  const { booked } = await searchParams;
  const bookings = await query<Booking>("SELECT * FROM bookings WHERE user_id = ? ORDER BY id DESC", [user.id]);

  return (
    <section className="container-x py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="mt-2 text-3xl font-semibold">Hello, {user.name.split(" ")[0]}</h1>
        </div>
        <div className="flex gap-3">
          {user.role === "admin" && <Link href="/admin" className="btn btn-navy">Admin panel</Link>}
          <Link href="/flights" className="btn btn-gold"><Icon name="plane" className="h-4 w-4" /> New search</Link>
          <form action={logoutAction}><button className="btn btn-ghost" type="submit">Sign out</button></form>
        </div>
      </div>

      {booked && (
        <p role="status" className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-5 text-emerald-900">
          <strong>Request received.</strong> Your reference is <span className="font-mono font-bold">{booked}</span>. Our team will contact you shortly to confirm the fare and next steps.
        </p>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-semibold">My flight requests</h2>
          {bookings.length === 0 ? (
            <div className="card mt-5 p-10 text-center">
              <p className="text-navy-600">You have not made a booking request yet.</p>
              <Link href="/flights" className="btn btn-gold mt-5">Search flights</Link>
            </div>
          ) : (
            <ul className="mt-5 space-y-4">
              {bookings.map((b) => {
                const f = airportByCode(b.from_code); const t = airportByCode(b.to_code);
                return (
                  <li key={b.id} className="card p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs font-bold tracking-wider text-gold-600">{b.ref}</p>
                        <p className="mt-1 font-display text-xl font-semibold">{f?.city || b.from_code} → {t?.city || b.to_code}</p>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>
                    <p className="mt-2 text-sm text-navy-600">
                      {fmtDate(b.depart_date)}{b.return_date && ` – ${fmtDate(b.return_date)}`} · {b.adults} traveller{b.adults > 1 ? "s" : ""} · {b.cabin}{b.airline && ` · ${b.airline}`}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy-100 pt-4">
                      <p className="text-sm text-navy-500">{b.price ? `Indicative: ${money(b.price, b.currency)}` : "Quote pending"}</p>
                      {["pending", "quoted"].includes(b.status) && (
                        <form action={cancelBookingAction}>
                          <input type="hidden" name="ref" value={b.ref} />
                          <button type="submit" className="text-sm font-semibold text-red-700 underline underline-offset-4 hover:text-red-900">Cancel request</button>
                        </form>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="space-y-8 lg:col-span-2">
          <div className="card p-7">
            <h2 className="text-xl font-semibold">Profile</h2>
            <p className="mb-5 mt-1 text-sm text-navy-500">{user.email}</p>
            <ActionForm action={updateProfileAction} submitLabel="Save changes" pendingLabel="Saving…">
              <Field label="Full name" name="name" required defaultValue={user.name} autoComplete="name" />
              <Field label="Phone / WhatsApp" name="phone" type="tel" defaultValue={user.phone} autoComplete="tel" />
            </ActionForm>
          </div>
          <div className="card p-7">
            <h2 className="text-xl font-semibold">Change password</h2>
            <div className="mt-5">
              <ActionForm action={changePasswordAction} submitLabel="Update password" pendingLabel="Updating…" resetOnOk>
                <Field label="Current password" name="current" type="password" required autoComplete="current-password" />
                <Field label="New password" name="next" type="password" required autoComplete="new-password" help="At least 8 characters." />
                <Field label="Confirm new password" name="confirm" type="password" required autoComplete="new-password" />
              </ActionForm>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
