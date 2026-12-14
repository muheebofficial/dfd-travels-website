import Link from "next/link";
import { deleteEntityAction } from "@/app/admin/actions";
import { query, type Service } from "@/lib/db";

export const metadata = { title: "Services" };

export default async function AdminServices() {
  const rows = await query<Service>("SELECT * FROM services ORDER BY sort, id");
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-semibold">Services</h1><p className="mt-1 text-navy-600">What appears on the Services page and homepage.</p></div>
        <Link href="/admin/services/new" className="btn btn-gold">Add service</Link>
      </div>
      <div className="card mt-8 divide-y divide-navy-100">
        {rows.map((s) => (
          <div key={s.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div><p className="font-semibold">{s.title} {!s.published && <span className="ml-2 rounded-full bg-navy-100 px-2 py-0.5 text-xs">Hidden</span>}</p><p className="text-xs text-navy-500">/services/{s.slug}{s.price_from ? ` · ${s.price_from}` : ""}</p></div>
            <div className="flex items-center gap-4 text-sm">
              <Link href={`/admin/services/${s.id}`} className="font-semibold text-navy-800 underline decoration-gold-400 underline-offset-4">Edit</Link>
              <form action={deleteEntityAction}><input type="hidden" name="entity" value="services" /><input type="hidden" name="id" value={s.id} /><button className="text-red-700 underline underline-offset-4" type="submit">Delete</button></form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
