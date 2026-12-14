import Image from "next/image";
import Link from "next/link";

// The seal image plus a wordmark that echoes the business card:
// navy "DFD" with gold "TRAVELS & TOURS".
export function Logo({ light = false, size = 52 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="DFD Travels & Tours, home">
      <Image
        src="/brand/logo-96.png"
        alt="DFD Travels & Tours seal"
        width={size}
        height={size}
        priority
        className="rounded-full shadow-md ring-1 ring-gold-400/40 transition group-hover:scale-105"
      />
      <span className="leading-none">
        <span className="block font-display text-2xl font-bold tracking-tight">
          <span className={light ? "text-white" : "text-navy-800"}>DFD</span>{" "}
          <span className="text-gold-500">TRAVELS</span>
        </span>
        <span className={`mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.3em] ${light ? "text-navy-200" : "text-navy-500"}`}>
          &amp; Tours · Nig. Ltd.
        </span>
      </span>
    </Link>
  );
}

export function Seal({ className = "", size = 600 }: { className?: string; size?: number }) {
  return (
    <Image src="/brand/logo-512.png" alt="" width={size} height={size} className={className} aria-hidden="true" sizes="(max-width: 768px) 70vw, 480px" />
  );
}
