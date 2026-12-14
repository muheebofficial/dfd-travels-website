import type { Metadata } from "next";
import Link from "next/link";
import { logoutAction } from "@/app/actions";
import { Logo } from "@/components/Logo";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: { default: "Admin", template: "%s | DFD Admin" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const links = [
  ["/admin", "Dashboard"],
  ["/admin/bookings", "Flight bookings"],
  ["/admin/enquiries", "Enquiries"],
  ["/admin/posts", "Blog posts"],
  ["/admin/services", "Services"],
  ["/admin/destinations", "Destinations"],
  ["/admin/users", "Users"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="bg-navy-50/50">
      <div className="container-x grid gap-8 py-10 lg:grid-cols-[230px_1fr]">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-5">
            <Logo size={44} />
            <p className="mt-4 text-xs text-navy-500">Signed in as<br /><span className="font-semibold text-navy-800">{admin.name}</span></p>
            <nav aria-label="Admin" className="mt-5 flex gap-1 overflow-x-auto lg:flex-col">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-navy-700 hover:bg-navy-50 hover:text-navy-900">{label}</Link>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-2 border-t border-navy-100 pt-4 text-sm">
              <Link href="/" className="font-medium text-navy-600 hover:text-navy-900">View website ↗</Link>
              <form action={logoutAction}><button className="font-medium text-red-700 hover:text-red-900" type="submit">Sign out</button></form>
            </div>
          </div>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
