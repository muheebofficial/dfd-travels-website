import { airports } from "@/lib/airports";
import { Icon } from "./Icon";

// Plain GET form: works without JavaScript and makes every search a shareable URL.
export function FlightSearchForm({
  defaults = {},
  compact = false,
}: {
  defaults?: { from?: string; to?: string; date?: string; returnDate?: string; adults?: number; cabin?: string };
  compact?: boolean;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const ng = airports.filter((a) => a.region === "NG");
  const world = airports.filter((a) => a.region !== "NG");
  const opt = (a: (typeof airports)[number]) => (
    <option key={a.code} value={a.code}>{a.city} ({a.code})</option>
  );
  return (
    <form action="/flights" method="get" className="grid gap-4 md:grid-cols-12" aria-label="Search flights">
      <div className="md:col-span-3">
        <label htmlFor="from" className="label">From</label>
        <select id="from" name="from" defaultValue={defaults.from || "LOS"} className="input">
          <optgroup label="Nigeria">{ng.map(opt)}</optgroup>
          <optgroup label="International">{world.map(opt)}</optgroup>
        </select>
      </div>
      <div className="md:col-span-3">
        <label htmlFor="to" className="label">To</label>
        <select id="to" name="to" defaultValue={defaults.to || "DXB"} className="input">
          <optgroup label="International">{world.map(opt)}</optgroup>
          <optgroup label="Nigeria">{ng.map(opt)}</optgroup>
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="date" className="label">Depart</label>
        <input id="date" name="date" type="date" required min={today} defaultValue={defaults.date} className="input" />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="returnDate" className="label">Return <span className="font-normal normal-case text-navy-400">(optional)</span></label>
        <input id="returnDate" name="returnDate" type="date" min={today} defaultValue={defaults.returnDate} className="input" />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="adults" className="label">Travellers</label>
        <select id="adults" name="adults" defaultValue={String(defaults.adults || 1)} className="input">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <option key={n} value={n}>{n} adult{n > 1 ? "s" : ""}</option>)}
        </select>
      </div>
      <div className={compact ? "md:col-span-4" : "md:col-span-3"}>
        <label htmlFor="cabin" className="label">Cabin</label>
        <select id="cabin" name="cabin" defaultValue={defaults.cabin || "economy"} className="input">
          <option value="economy">Economy</option>
          <option value="premium">Premium economy</option>
          <option value="business">Business</option>
        </select>
      </div>
      <div className={`flex items-end ${compact ? "md:col-span-8" : "md:col-span-9"}`}>
        <button type="submit" className="btn btn-gold w-full md:w-auto md:min-w-52">
          <Icon name="plane" className="h-4 w-4" /> Search flights
        </button>
      </div>
    </form>
  );
}
