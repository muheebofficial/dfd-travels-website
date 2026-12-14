import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { loginAction } from "@/app/actions";
import { ActionForm, Field } from "@/components/ActionForm";
import { Logo } from "@/components/Logo";
import { currentUser, safeNext } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const user = await currentUser();
  if (user) redirect(safeNext(next, user.role === "admin" ? "/admin" : "/account"));
  const n = safeNext(next, "");

  return (
    <section className="hero-bg flex min-h-[70vh] items-center py-16">
      <div className="container-x max-w-md">
        <div className="card p-8 sm:p-10">
          <div className="mb-6 flex justify-center"><Logo /></div>
          <h1 className="text-center text-2xl font-semibold">Welcome back</h1>
          <p className="mb-6 mt-1 text-center text-sm text-navy-500">Sign in to manage your bookings.</p>
          <ActionForm action={loginAction} submitLabel="Sign in" pendingLabel="Signing in…" buttonClass="btn btn-gold w-full">
            <input type="hidden" name="next" value={n} />
            <Field label="Email" name="email" type="email" required autoComplete="email" />
            <Field label="Password" name="password" type="password" required autoComplete="current-password" />
          </ActionForm>
          <p className="mt-6 text-center text-sm text-navy-600">
            New here? <Link href={`/register${n ? `?next=${encodeURIComponent(n)}` : ""}`} className="font-semibold text-navy-800 underline decoration-gold-400 underline-offset-4">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
