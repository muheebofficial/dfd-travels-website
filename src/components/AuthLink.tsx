"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Me = { name: string; role: string } | null;

// Pages stay static and fast; this one small request decides whether to show
// "Sign in" or the account link.
export function AuthLink({ className = "" }: { className?: string }) {
  const [me, setMe] = useState<Me | undefined>(undefined);
  useEffect(() => {
    let live = true;
    fetch("/api/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => live && setMe(j?.user ?? null))
      .catch(() => live && setMe(null));
    return () => { live = false; };
  }, []);

  if (me) {
    return (
      <Link href={me.role === "admin" ? "/admin" : "/account"} className={className}>
        {me.role === "admin" ? "Admin" : "My account"}
      </Link>
    );
  }
  return <Link href="/login" className={className}>Sign in</Link>;
}
