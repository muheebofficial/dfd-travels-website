import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { registerAction } from "@/app/actions";
import { ActionForm, Field } from "@/components/ActionForm";
import { Logo } from "@/components/Logo";
import { currentUser, safeNext } from "@/lib/auth";

export const metadata: Metadata = { title: "Create an account", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const user = await currentUser();
  if (user) redirect(safeNext(next, "/account"));
  const n = safeNext(next, "");

  return (
    <section className="hero-bg flex min-h-[70vh] items-center py-16">
      <div className="container-x max-w-lg">
        <div className="card p-8 sm:p-10">
          <div className="mb-6 flex justify-center"><Logo /></div>
          <h1 className="text-center text-2xl font-semibold">Create your account</h1>
          <p className="mb-6 mt-1 text-center text-sm text-navy-500">Book flights and track every request in one place.</p>
          <ActionForm action={registerAction} submitLabel="Create account" pendingLabel="Creating…" buttonClass="btn btn-gold w-full">
            <input type="hidden" name="next" value={n} />
            <Field label="Full name" name="name" required autoComplete="name" />
            <Field label="Email" name="email" type="email" required autoComplete="email" />
            <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Password" name="password" type="password" required autoComplete="new-password" help="At least 8 characters." />
              <Field label="Confirm" name="confirm" type="password" required autoComplete="new-password" />
            </div>
            <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          </ActionForm>
          <p className="mt-6 text-center text-sm text-navy-600">
            Already registered? <Link href={`/login${n ? `?next=${encodeURIComponent(n)}` : ""}`} className="font-semibold text-navy-800 underline decoration-gold-400 underline-offset-4">Sign in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
