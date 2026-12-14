"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { one, run } from "@/lib/db";
import {
  checkPassword, clearThrottle, endSession, hashPassword, requireUser, safeNext, startSession, throttled,
} from "@/lib/auth";
import { airportByCode } from "@/lib/airports";
import type { FormState } from "@/components/ActionForm";

const str = (d: FormData, k: string) => String(d.get(k) ?? "").trim();
const firstError = (e: z.ZodError) => e.issues[0]?.message || "Please check the form and try again.";

async function clientKey(extra: string) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  return `${extra}|${ip}`;
}

// ---------------- Accounts ----------------
const registerSchema = z.object({
  name: z.string().min(2, "Please enter your full name.").max(80),
  email: z.string().email("Please enter a valid email address.").max(120),
  phone: z.string().max(25).optional(),
  password: z.string().min(8, "Use at least 8 characters for your password.").max(100),
});

export async function registerAction(_: FormState, data: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse({
    name: str(data, "name"),
    email: str(data, "email").toLowerCase(),
    phone: str(data, "phone") || undefined,
    password: String(data.get("password") ?? ""),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (data.get("password") !== data.get("confirm")) return { error: "The two passwords do not match." };
  if (str(data, "website")) return { error: "Could not create the account." }; // honeypot

  const key = await clientKey("register");
  if (throttled(key, 10, 60 * 60 * 1000)) return { error: "Too many attempts. Please try again later." };

  const exists = await one("SELECT id FROM users WHERE email = ?", [parsed.data.email]);
  if (exists) return { error: "An account with this email already exists. Try signing in instead." };

  const hash = await hashPassword(parsed.data.password);
  const res = await run("INSERT INTO users (name,email,phone,password_hash,role) VALUES (?,?,?,?, 'user')", [
    parsed.data.name, parsed.data.email, parsed.data.phone ?? null, hash,
  ]);
  await startSession({ id: Number(res.lastInsertRowid), role: "user" });
  redirect(safeNext(str(data, "next")));
}

export async function loginAction(_: FormState, data: FormData): Promise<FormState> {
  const email = str(data, "email").toLowerCase();
  const password = String(data.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const key = await clientKey(email);
  if (throttled(key)) return { error: "Too many sign-in attempts. Please wait 15 minutes and try again." };

  const row = await one<{ id: number; role: string; password_hash: string }>(
    "SELECT id, role, password_hash FROM users WHERE email = ?", [email],
  );
  // Compare even when the user is missing so response time doesn't reveal which emails exist.
  const ok = await checkPassword(password, row?.password_hash ?? "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv");
  if (!row || !ok) return { error: "Incorrect email or password." };

  clearThrottle(key);
  await startSession(row);
  const fallback = row.role === "admin" ? "/admin" : "/account";
  redirect(safeNext(str(data, "next"), fallback));
}

export async function logoutAction() {
  await endSession();
  redirect("/");
}

export async function updateProfileAction(_: FormState, data: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = str(data, "name");
  const phone = str(data, "phone");
  if (name.length < 2) return { error: "Please enter your full name." };
  await run("UPDATE users SET name = ?, phone = ? WHERE id = ?", [name, phone || null, user.id]);
  revalidatePath("/account");
  return { ok: "Profile updated." };
}

export async function changePasswordAction(_: FormState, data: FormData): Promise<FormState> {
  const user = await requireUser();
  const current = String(data.get("current") ?? "");
  const next = String(data.get("next") ?? "");
  if (next.length < 8) return { error: "Use at least 8 characters for your new password." };
  if (next !== data.get("confirm")) return { error: "The new passwords do not match." };
  const row = await one<{ password_hash: string }>("SELECT password_hash FROM users WHERE id = ?", [user.id]);
  if (!row || !(await checkPassword(current, row.password_hash))) return { error: "Your current password is incorrect." };
  await run("UPDATE users SET password_hash = ? WHERE id = ?", [await hashPassword(next), user.id]);
  return { ok: "Password changed." };
}

// ---------------- Contact ----------------
const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(80),
  email: z.string().email("Please enter a valid email address.").max(120),
  phone: z.string().max(25).optional(),
  service: z.string().max(80).optional(),
  message: z.string().min(10, "Please tell us a little more (at least 10 characters).").max(3000),
});

export async function contactAction(_: FormState, data: FormData): Promise<FormState> {
  if (str(data, "website")) return { ok: "Thank you. We will be in touch shortly." }; // honeypot: pretend success
  const parsed = contactSchema.safeParse({
    name: str(data, "name"), email: str(data, "email"), phone: str(data, "phone") || undefined,
    service: str(data, "service") || undefined, message: str(data, "message"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const key = await clientKey("contact");
  if (throttled(key, 6, 60 * 60 * 1000)) return { error: "You have sent several messages already. Please call or WhatsApp us instead." };

  const d = parsed.data;
  await run("INSERT INTO enquiries (name,email,phone,service,message) VALUES (?,?,?,?,?)", [
    d.name, d.email, d.phone ?? null, d.service ?? null, d.message,
  ]);
  return { ok: "Thank you. Your message has reached our team and we will reply as soon as we can." };
}

// ---------------- Flight booking requests ----------------
const REF_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeRef() {
  let s = "";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  for (const b of bytes) s += REF_CHARS[b % REF_CHARS.length];
  return `DFD-${s}`;
}

export async function bookingAction(_: FormState, data: FormData): Promise<FormState> {
  const user = await requireUser("/flights");
  const from = str(data, "from").toUpperCase();
  const to = str(data, "to").toUpperCase();
  const date = str(data, "date");
  const returnDate = str(data, "returnDate") || null;
  const adults = Number(str(data, "adults"));
  const cabin = str(data, "cabin");

  if (!airportByCode(from) || !airportByCode(to) || from === to) return { error: "That route isn't valid. Please search again." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < new Date().toISOString().slice(0, 10)) return { error: "Please choose a departure date in the future." };
  if (!Number.isInteger(adults) || adults < 1 || adults > 9) return { error: "Choose between 1 and 9 travellers." };
  if (!["economy", "premium", "business"].includes(cabin)) return { error: "Invalid cabin." };

  const passengers: { name: string }[] = [];
  for (let i = 1; i <= adults; i++) {
    const name = str(data, `passenger${i}`);
    if (name.length < 3) return { error: `Please enter the full name of traveller ${i}, exactly as on the passport.` };
    passengers.push({ name });
  }
  const phone = str(data, "phone");
  if (phone.length < 7) return { error: "Please give us a phone or WhatsApp number we can reach you on." };

  const price = Number(str(data, "price"));
  const ref = makeRef();
  await run(
    `INSERT INTO bookings (ref,user_id,from_code,to_code,depart_date,return_date,adults,cabin,airline,depart_time,price,currency,passengers,contact_phone,notes)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [
      ref, user.id, from, to, date, returnDate, adults, cabin,
      str(data, "airline").slice(0, 60) || null, str(data, "departTime").slice(0, 5) || null,
      Number.isFinite(price) && price > 0 ? Math.round(price) : null,
      str(data, "currency").slice(0, 3) || "NGN", JSON.stringify(passengers), phone.slice(0, 25),
      [str(data, "via") && `Via ${str(data, "via")}`, str(data, "notes")].filter(Boolean).join(" · ").slice(0, 600) || null,
    ],
  );
  revalidatePath("/account");
  redirect(`/account?booked=${ref}`);
}

export async function cancelBookingAction(data: FormData) {
  const user = await requireUser();
  const ref = String(data.get("ref") ?? "");
  await run("UPDATE bookings SET status='cancelled' WHERE ref = ? AND user_id = ? AND status IN ('pending','quoted')", [ref, user.id]);
  revalidatePath("/account");
}
