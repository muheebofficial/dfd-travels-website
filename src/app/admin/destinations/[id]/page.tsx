import { notFound } from "next/navigation";
import { saveDestinationAction } from "@/app/admin/actions";
import { EntityForm, type FieldDef } from "@/components/EntityForm";
import { one, type Destination } from "@/lib/db";

export const metadata = { title: "Edit destination" };

const fields: FieldDef[] = [
  { name: "city", label: "City", required: true },
  { name: "country", label: "Country", required: true },
  { name: "iata", label: "Airport code (IATA)", required: true, help: "Three letters, e.g. DXB. Used for flight searches." },
  { name: "region", label: "Region", help: "Groups destinations on the page, e.g. Middle East, Africa, Europe, Asia." },
  { name: "tag", label: "Label", help: "Optional badge, e.g. Umrah, Popular, Work visa." },
  { name: "summary", label: "Summary", type: "textarea", rows: 3, required: true },
  { name: "slug", label: "URL slug", help: "Leave blank to build it from the city." },
  { name: "image", label: "Image URL", help: "Optional. Leave blank to use the default photo." },
  { name: "sort", label: "Sort order", type: "number" },
  { name: "published", label: "Visible on the website", type: "checkbox" },
];

export default async function EditDestination({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let values: Record<string, string | number | null> = { published: 1, sort: 99 };
  let numeric: number | undefined;
  if (id !== "new") {
    numeric = Number(id);
    const d = Number.isInteger(numeric) ? await one<Destination>("SELECT * FROM destinations WHERE id = ?", [numeric]) : null;
    if (!d) notFound();
    values = { ...d };
  }
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-3xl font-semibold">{numeric ? "Edit destination" : "Add destination"}</h1>
      <div className="card p-7"><EntityForm action={saveDestinationAction} fields={fields} values={values} id={numeric} cancelHref="/admin/destinations" /></div>
    </div>
  );
}
