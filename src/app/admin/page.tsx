import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import { one, query, type Booking, type Enquiry } from "@/lib/db";
import { fmtDate } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function AdminHome() {
  const [users, pending, newEnq, posts, bookings, enquiries] = await Promise.all([
    one<{ n: number }>("SELECT COUNT(*) AS n FROM users"),
    one<{ n: number }>("SELECT COUNT(*) AS n FROM bookings WHERE status = 'pending'"),
    one<{ n: number }>("SELECT COUNT(*) AS n FROM enquiries WHERE status = 'new'"),
    one<{ n: number }>("SELECT COUNT(*) AS n FROM posts WHERE published = 1"),
    query<Booking>("SELECT * FROM bookings ORDER BY id DESC LIMIT 5"),
    query<Enquiry>("SELECT * FROM enquiries ORDER BY id DESC LIMIT 5"),
  ]);
  const stats = [
    ["Pending bookings", pending?.n ?? 0, "/admin/bookings"],
    ["New enquiries", newEnq?.n ?? 0, "/admin/enquiries"],
    ["Registered users", users?.n ?? 0, "/admin/users"],
    ["Published posts", posts?.n ?? 0, "/admin/posts"],
  ] as const;

  return (
    <div>
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-navy-600">Everything happening on the site, in one place.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, n, href]) => (
          <Link key={label} href={href} className="card p-6 transition hover:-translate-y-0.5 hover:border-gold-300">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">{label}</p>
            <p className="mt-2 font-display text-4xl font-bold text-navy-800">{n}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        <section className="card p-6">
          <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">Latest bookings</h2><Link href="/admin/bookings" className="text-sm font-semibold text-gold-600">View all</Link></div>
          <ul className="mt-4 divide-y divide-navy-100">
            {bookings.length === 0 && <li className="py-6 text-sm text-navy-500">No booking requests yet.</li>}
            {bookings.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span><span className="font-mono text-xs font-bold text-gold-600">{b.ref}</span><br />{b.from_code} → {b.to_code} · {fmtDate(b.depart_date)}</span>
                <StatusBadge status={b.status} />
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-6">
          <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">Latest enquiries</h2><Link href="/admin/enquiries" className="text-sm font-semibold text-gold-600">View all</Link></div>
          <ul className="mt-4 divide-y divide-navy-100">
            {enquiries.length === 0 && <li className="py-6 text-sm text-navy-500">No enquiries yet.</li>}
            {enquiries.map((e) => (
              <li key={e.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span><span className="font-semibold">{e.name}</span><br /><span className="line-clamp-1 text-navy-600">{e.message}</span></span>
                <StatusBadge status={e.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
