import { updateBookingAction } from "@/app/admin/actions";
import { StatusBadge } from "@/components/StatusBadge";
import { airportByCode } from "@/lib/airports";
import { query, type Booking } from "@/lib/db";
import { fmtDate, money, waLink } from "@/lib/utils";

export const metadata = { title: "Flight bookings" };

type Row = Booking & { user_name: string | null; user_email: string | null };

export default async function AdminBookings() {
  const rows = await query<Row>(
    `SELECT b.*, u.name AS user_name, u.email AS user_email
     FROM bookings b LEFT JOIN users u ON u.id = b.user_id ORDER BY b.id DESC LIMIT 200`,
  );
  return (
    <div>
      <h1 className="text-3xl font-semibold">Flight bookings</h1>
      <p className="mt-1 text-navy-600">Requests submitted from the website. Confirm the live fare, update the status and contact the customer.</p>

      {rows.length === 0 && <p className="card mt-8 p-10 text-center text-navy-500">No booking requests yet.</p>}
      <ul className="mt-8 space-y-5">
        {rows.map((b) => {
          const pax: { name: string }[] = (() => { try { return JSON.parse(b.passengers); } catch { return []; } })();
          const wa = waLink(b.contact_phone, `Hello, this is DFD Travels about your flight request ${b.ref}.`);
          return (
            <li key={b.id} className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-bold tracking-wider text-gold-600">{b.ref} · {fmtDate(b.created_at)}</p>
                  <p className="mt-1 font-display text-xl font-semibold">
                    {airportByCode(b.from_code)?.city || b.from_code} → {airportByCode(b.to_code)?.city || b.to_code}
                  </p>
                  <p className="text-sm text-navy-600">
                    {fmtDate(b.depart_date)}{b.return_date && ` – ${fmtDate(b.return_date)}`} · {b.adults} traveller{b.adults > 1 ? "s" : ""} · {b.cabin}
                    {b.airline && ` · ${b.airline}`}{b.depart_time && ` · ${b.depart_time}`}
                  </p>
                </div>
                <StatusBadge status={b.status} />
              </div>

              <div className="mt-4 grid gap-4 rounded-xl bg-navy-50/60 p-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">Customer</p>
                  <p className="font-medium">{b.user_name || "Deleted user"}</p>
                  <p className="text-navy-600">{b.user_email}</p>
                  <p className="text-navy-600">{b.contact_phone} {wa && <a href={wa} className="ml-2 font-semibold text-emerald-700 underline underline-offset-4">WhatsApp</a>}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">Passengers (as on passport)</p>
                  <ul>{pax.map((p, i) => <li key={i}>{i + 1}. {p.name}</li>)}</ul>
                </div>
              </div>

              <form action={updateBookingAction} className="mt-4 grid gap-3 sm:grid-cols-[150px_150px_1fr_auto] sm:items-end">
                <input type="hidden" name="id" value={b.id} />
                <div>
                  <label className="label" htmlFor={`s${b.id}`}>Status</label>
                  <select id={`s${b.id}`} name="status" defaultValue={b.status} className="input">
                    {["pending", "quoted", "confirmed", "ticketed", "cancelled"].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor={`p${b.id}`}>Final price</label>
                  <input id={`p${b.id}`} name="price" type="number" min="0" defaultValue={b.price ?? ""} className="input" placeholder={b.price ? money(b.price, b.currency) : "₦"} />
                </div>
                <div>
                  <label className="label" htmlFor={`n${b.id}`}>Internal notes</label>
                  <input id={`n${b.id}`} name="notes" defaultValue={b.notes ?? ""} className="input" maxLength={600} />
                </div>
                <button className="btn btn-navy" type="submit">Save</button>
              </form>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
