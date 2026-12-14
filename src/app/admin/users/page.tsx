import { deleteUserAction, setRoleAction } from "@/app/admin/actions";
import { StatusBadge } from "@/components/StatusBadge";
import { requireAdmin } from "@/lib/auth";
import { query, type User } from "@/lib/db";
import { fmtDate } from "@/lib/utils";

export const metadata = { title: "Users" };

export default async function AdminUsers() {
  const me = await requireAdmin();
  const rows = await query<User>("SELECT id,name,email,phone,role,created_at FROM users ORDER BY id DESC");
  return (
    <div>
      <h1 className="text-3xl font-semibold">Users</h1>
      <p className="mt-1 text-navy-600">Everyone with an account. Admins can manage all content on this panel.</p>
      <div className="card mt-8 divide-y divide-navy-100">
        {rows.map((u) => (
          <div key={u.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="min-w-0">
              <p className="font-semibold">{u.name} <StatusBadge status={u.role} /></p>
              <p className="truncate text-sm text-navy-600">{u.email}{u.phone && ` · ${u.phone}`}</p>
              <p className="text-xs text-navy-400">Joined {fmtDate(u.created_at)}</p>
            </div>
            {u.id === me.id ? (
              <span className="text-xs text-navy-500">This is you</span>
            ) : (
              <div className="flex items-center gap-4 text-sm">
                <form action={setRoleAction}>
                  <input type="hidden" name="id" value={u.id} />
                  <input type="hidden" name="role" value={u.role === "admin" ? "user" : "admin"} />
                  <button className="font-semibold text-navy-800 underline decoration-gold-400 underline-offset-4" type="submit">{u.role === "admin" ? "Remove admin" : "Make admin"}</button>
                </form>
                <form action={deleteUserAction}>
                  <input type="hidden" name="id" value={u.id} />
                  <button className="text-red-700 underline underline-offset-4" type="submit">Delete</button>
                </form>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
