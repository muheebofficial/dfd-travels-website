const styles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900",
  quoted: "bg-sky-100 text-sky-900",
  confirmed: "bg-emerald-100 text-emerald-900",
  ticketed: "bg-emerald-200 text-emerald-950",
  cancelled: "bg-navy-100 text-navy-700",
  new: "bg-amber-100 text-amber-900",
  contacted: "bg-sky-100 text-sky-900",
  closed: "bg-navy-100 text-navy-700",
  admin: "bg-gold-200 text-gold-900",
  user: "bg-navy-100 text-navy-700",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status] || styles.closed}`}>
      {status}
    </span>
  );
}
