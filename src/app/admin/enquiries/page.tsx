import { deleteEnquiryAction, updateEnquiryAction } from "@/app/admin/actions";
import { StatusBadge } from "@/components/StatusBadge";
import { query, type Enquiry } from "@/lib/db";
import { fmtDate, waLink } from "@/lib/utils";

export const metadata = { title: "Enquiries" };

export default async function AdminEnquiries() {
  const rows = await query<Enquiry>("SELECT * FROM enquiries ORDER BY id DESC LIMIT 200");
  return (
    <div>
      <h1 className="text-3xl font-semibold">Enquiries</h1>
      <p className="mt-1 text-navy-600">Messages from the contact form.</p>
      {rows.length === 0 && <p className="card mt-8 p-10 text-center text-navy-500">No enquiries yet.</p>}
      <ul className="mt-8 space-y-4">
        {rows.map((e) => {
          const wa = waLink(e.phone, `Hello ${e.name}, this is DFD Travels replying to your enquiry.`);
          return (
            <li key={e.id} className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{e.name} {e.service && <span className="ml-2 rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-semibold text-gold-800">{e.service}</span>}</p>
                  <p className="text-xs text-navy-500">{fmtDate(e.created_at, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</p>
                </div>
                <StatusBadge status={e.status} />
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-navy-800">{e.message}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-navy-100 pt-4 text-sm">
                <a href={`mailto:${e.email}?subject=${encodeURIComponent("Your enquiry to DFD Travels & Tours")}`} className="font-semibold text-navy-700 underline decoration-gold-400 underline-offset-4">{e.email}</a>
                {e.phone && <a href={`tel:${e.phone}`} className="font-semibold text-navy-700">{e.phone}</a>}
                {wa && <a href={wa} className="font-semibold text-emerald-700 underline underline-offset-4">WhatsApp</a>}
                <form action={updateEnquiryAction} className="ml-auto flex items-center gap-2">
                  <input type="hidden" name="id" value={e.id} />
                  <label className="sr-only" htmlFor={`e${e.id}`}>Status</label>
                  <select id={`e${e.id}`} name="status" defaultValue={e.status} className="input !w-auto !py-2">
                    {["new", "contacted", "closed"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <button className="btn btn-navy !py-2" type="submit">Update</button>
                </form>
                <form action={deleteEnquiryAction}>
                  <input type="hidden" name="id" value={e.id} />
                  <button className="text-red-700 underline underline-offset-4 hover:text-red-900" type="submit">Delete</button>
                </form>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
