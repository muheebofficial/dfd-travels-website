import { notFound } from "next/navigation";
import { saveServiceAction } from "@/app/admin/actions";
import { EntityForm, type FieldDef } from "@/components/EntityForm";
import { one, type Service } from "@/lib/db";

export const metadata = { title: "Edit service" };

const icons = ["plane", "kaaba", "passport", "briefcase", "globe", "palm"].map((v) => ({ value: v, label: v }));
const fields: FieldDef[] = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "URL slug", help: "Leave blank to build it from the title." },
  { name: "summary", label: "Short summary", type: "textarea", rows: 2, required: true },
  { name: "description", label: "Full description", type: "textarea", rows: 10, required: true, help: "Blank line between paragraphs. Markdown headings and lists work." },
  { name: "icon", label: "Icon", type: "select", options: icons },
  { name: "price_from", label: "Price label", help: "Optional, e.g. “From ₦2,500,000”. Leave empty to show “Learn more”." },
  { name: "sort", label: "Sort order", type: "number", help: "Lower numbers appear first." },
  { name: "published", label: "Visible on the website", type: "checkbox" },
];

export default async function EditService({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let values: Record<string, string | number | null> = { icon: "plane", published: 1, sort: 99 };
  let numeric: number | undefined;
  if (id !== "new") {
    numeric = Number(id);
    const s = Number.isInteger(numeric) ? await one<Service>("SELECT * FROM services WHERE id = ?", [numeric]) : null;
    if (!s) notFound();
    values = { ...s };
  }
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-3xl font-semibold">{numeric ? "Edit service" : "Add service"}</h1>
      <div className="card p-7"><EntityForm action={saveServiceAction} fields={fields} values={values} id={numeric} cancelHref="/admin/services" /></div>
    </div>
  );
}
