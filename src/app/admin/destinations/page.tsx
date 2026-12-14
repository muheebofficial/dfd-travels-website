import Link from "next/link";
import { deleteEntityAction } from "@/app/admin/actions";
import { query, type Destination } from "@/lib/db";

export const metadata = { title: "Destinations" };

export default async function AdminDestinations() {
  const rows = await query<Destination>("SELECT * FROM destinations ORDER BY sort, id");
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-semibold">Destinations</h1><p className="mt-1 text-navy-600">Places shown on the Destinations page.</p></div>
        <Link href="/admin/destinations/new" className="btn btn-gold">Add destination</Link>
      </div>
      <div className="card mt-8 divide-y divide-navy-100">
        {rows.map((d) => (
          <div key={d.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div><p className="font-semibold"><span className="mr-2 rounded bg-navy-800 px-2 py-0.5 text-xs font-bold tracking-wider text-gold-300">{d.iata}</span>{d.city}, {d.country} {!d.published && <span className="ml-2 rounded-full bg-navy-100 px-2 py-0.5 text-xs">Hidden</span>}</p><p className="text-xs text-navy-500">{d.region} · {d.tag}</p></div>
            <div className="flex items-center gap-4 text-sm">
              <Link href={`/admin/destinations/${d.id}`} className="font-semibold text-navy-800 underline decoration-gold-400 underline-offset-4">Edit</Link>
              <form action={deleteEntityAction}><input type="hidden" name="entity" value="destinations" /><input type="hidden" name="id" value={d.id} /><button className="text-red-700 underline underline-offset-4" type="submit">Delete</button></form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
