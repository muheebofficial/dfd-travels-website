import Link from "next/link";
import { deleteEntityAction } from "@/app/admin/actions";
import { StatusBadge } from "@/components/StatusBadge";
import { query, type Post } from "@/lib/db";
import { fmtDate } from "@/lib/utils";

export const metadata = { title: "Blog posts" };

export default async function AdminPosts() {
  const rows = await query<Post>("SELECT * FROM posts ORDER BY id DESC");
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-semibold">Blog posts</h1><p className="mt-1 text-navy-600">Write, publish and unpublish articles.</p></div>
        <Link href="/admin/posts/new" className="btn btn-gold">New post</Link>
      </div>
      <div className="card mt-8 divide-y divide-navy-100">
        {rows.length === 0 && <p className="p-10 text-center text-navy-500">No posts yet.</p>}
        {rows.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="min-w-0">
              <p className="truncate font-semibold">{p.title}</p>
              <p className="text-xs text-navy-500">/blog/{p.slug} · updated {fmtDate(p.updated_at)}</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <StatusBadge status={p.published ? "confirmed" : "pending"} />
              <span className="sr-only">{p.published ? "Published" : "Draft"}</span>
              {p.published ? <Link href={`/blog/${p.slug}`} className="font-semibold text-navy-600 underline underline-offset-4">View</Link> : null}
              <Link href={`/admin/posts/${p.id}`} className="font-semibold text-navy-800 underline decoration-gold-400 underline-offset-4">Edit</Link>
              <form action={deleteEntityAction}>
                <input type="hidden" name="entity" value="posts" /><input type="hidden" name="id" value={p.id} />
                <button className="text-red-700 underline underline-offset-4 hover:text-red-900" type="submit">Delete</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
