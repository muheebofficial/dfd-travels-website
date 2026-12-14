"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { one, run } from "@/lib/db";
import { slugify } from "@/lib/utils";
import type { FormState } from "@/components/ActionForm";

const str = (d: FormData, k: string) => String(d.get(k) ?? "").trim();
const flag = (d: FormData, k: string) => (d.get(k) ? 1 : 0);
const refresh = () => revalidatePath("/", "layout");

function isUnique(e: unknown) {
  return String((e as Error)?.message || "").includes("UNIQUE");
}

// ---------- Posts ----------
export async function savePostAction(_: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(str(data, "id")) || 0;
  const title = str(data, "title");
  const content = String(data.get("content") ?? "").trim();
  const excerpt = str(data, "excerpt");
  if (title.length < 3) return { error: "Please give the post a title." };
  if (excerpt.length < 10) return { error: "Add a short excerpt (used on cards and in Google results)." };
  if (content.length < 20) return { error: "The post body is too short." };
  const slug = slugify(str(data, "slug") || title);
  if (!slug) return { error: "Could not make a URL from that title." };
  const published = flag(data, "published");
  const cover = str(data, "cover") || null;
  const author = str(data, "author") || "DFD Travels Team";

  try {
    if (id) {
      const prev = await one<{ published: number; published_at: string | null }>("SELECT published, published_at FROM posts WHERE id = ?", [id]);
      const publishedAt = published ? prev?.published_at || new Date().toISOString() : prev?.published_at ?? null;
      await run(
        "UPDATE posts SET slug=?, title=?, excerpt=?, content=?, cover=?, author=?, published=?, published_at=?, updated_at=datetime('now') WHERE id=?",
        [slug, title, excerpt, content, cover, author, published, publishedAt, id],
      );
    } else {
      await run(
        "INSERT INTO posts (slug,title,excerpt,content,cover,author,published,published_at) VALUES (?,?,?,?,?,?,?,?)",
        [slug, title, excerpt, content, cover, author, published, published ? new Date().toISOString() : null],
      );
    }
  } catch (e) {
    if (isUnique(e)) return { error: "Another post already uses that URL slug. Change the slug and try again." };
    throw e;
  }
  refresh();
  redirect("/admin/posts");
}

// ---------- Services ----------
export async function saveServiceAction(_: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(str(data, "id")) || 0;
  const title = str(data, "title");
  const summary = str(data, "summary");
  const description = String(data.get("description") ?? "").trim();
  if (title.length < 3 || summary.length < 10 || description.length < 20) return { error: "Please fill in the title, summary and description." };
  const slug = slugify(str(data, "slug") || title);
  const vals = [slug, title, summary, description, str(data, "icon") || "plane", str(data, "price_from") || null, Number(str(data, "sort")) || 0, flag(data, "published")];
  try {
    if (id) await run("UPDATE services SET slug=?, title=?, summary=?, description=?, icon=?, price_from=?, sort=?, published=? WHERE id=?", [...vals, id]);
    else await run("INSERT INTO services (slug,title,summary,description,icon,price_from,sort,published) VALUES (?,?,?,?,?,?,?,?)", vals);
  } catch (e) {
    if (isUnique(e)) return { error: "Another service already uses that URL slug." };
    throw e;
  }
  refresh();
  redirect("/admin/services");
}

// ---------- Destinations ----------
export async function saveDestinationAction(_: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(str(data, "id")) || 0;
  const city = str(data, "city");
  const country = str(data, "country");
  const iata = str(data, "iata").toUpperCase();
  const summary = str(data, "summary");
  if (!city || !country || !/^[A-Z]{3}$/.test(iata) || summary.length < 10) return { error: "City, country, a 3-letter airport code and a summary are required." };
  const slug = slugify(str(data, "slug") || city);
  const vals = [slug, city, country, iata, str(data, "region"), summary, str(data, "tag") || null, str(data, "image") || null, Number(str(data, "sort")) || 0, flag(data, "published")];
  try {
    if (id) await run("UPDATE destinations SET slug=?, city=?, country=?, iata=?, region=?, summary=?, tag=?, image=?, sort=?, published=? WHERE id=?", [...vals, id]);
    else await run("INSERT INTO destinations (slug,city,country,iata,region,summary,tag,image,sort,published) VALUES (?,?,?,?,?,?,?,?,?,?)", vals);
  } catch (e) {
    if (isUnique(e)) return { error: "Another destination already uses that URL slug." };
    throw e;
  }
  refresh();
  redirect("/admin/destinations");
}

// ---------- Deletes ----------
const TABLES: Record<string, string> = { posts: "posts", services: "services", destinations: "destinations" };
export async function deleteEntityAction(data: FormData) {
  await requireAdmin();
  const table = TABLES[str(data, "entity")];
  const id = Number(str(data, "id"));
  if (!table || !id) return;
  await run(`DELETE FROM ${table} WHERE id = ?`, [id]); // table name comes from the allow-list above
  refresh();
  revalidatePath(`/admin/${table}`);
}

// ---------- Bookings ----------
const BOOKING_STATUSES = ["pending", "quoted", "confirmed", "ticketed", "cancelled"];
export async function updateBookingAction(data: FormData) {
  await requireAdmin();
  const id = Number(str(data, "id"));
  const status = str(data, "status");
  if (!id || !BOOKING_STATUSES.includes(status)) return;
  const price = Number(str(data, "price"));
  await run("UPDATE bookings SET status = ?, notes = ?, price = ? WHERE id = ?", [
    status, str(data, "notes").slice(0, 600) || null, Number.isFinite(price) && price > 0 ? Math.round(price) : null, id,
  ]);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

// ---------- Enquiries ----------
const ENQUIRY_STATUSES = ["new", "contacted", "closed"];
export async function updateEnquiryAction(data: FormData) {
  await requireAdmin();
  const id = Number(str(data, "id"));
  const status = str(data, "status");
  if (!id || !ENQUIRY_STATUSES.includes(status)) return;
  await run("UPDATE enquiries SET status = ? WHERE id = ?", [status, id]);
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}
export async function deleteEnquiryAction(data: FormData) {
  await requireAdmin();
  const id = Number(str(data, "id"));
  if (id) await run("DELETE FROM enquiries WHERE id = ?", [id]);
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}

// ---------- Users ----------
export async function setRoleAction(data: FormData) {
  const me = await requireAdmin();
  const id = Number(str(data, "id"));
  const role = str(data, "role") === "admin" ? "admin" : "user";
  if (!id || id === me.id) return; // never let an admin demote themselves by accident
  await run("UPDATE users SET role = ? WHERE id = ?", [role, id]);
  revalidatePath("/admin/users");
}
export async function deleteUserAction(data: FormData) {
  const me = await requireAdmin();
  const id = Number(str(data, "id"));
  if (!id || id === me.id) return;
  await run("DELETE FROM users WHERE id = ?", [id]);
  revalidatePath("/admin/users");
}
