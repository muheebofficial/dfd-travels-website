import { notFound } from "next/navigation";
import { savePostAction } from "@/app/admin/actions";
import { EntityForm, type FieldDef } from "@/components/EntityForm";
import { one, type Post } from "@/lib/db";

export const metadata = { title: "Edit post" };

const fields: FieldDef[] = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "URL slug", help: "Leave blank to build it from the title. Changing it later changes the post's address." },
  { name: "excerpt", label: "Excerpt", type: "textarea", rows: 3, required: true, help: "One or two sentences. Shown on cards and used as the meta description." },
  { name: "content", label: "Body", type: "textarea", rows: 18, required: true, mono: true, help: "Markdown: ## Heading, **bold**, *italic*, - bullet lists, [link](https://…)." },
  { name: "cover", label: "Cover image URL", help: "Optional. Used as the social-share image." },
  { name: "author", label: "Author" },
  { name: "published", label: "Published", type: "checkbox", help: "Untick to keep it as a draft." },
];

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let values: Record<string, string | number | null> = { author: "DFD Travels Team", published: 0 };
  let numeric: number | undefined;
  if (id !== "new") {
    numeric = Number(id);
    const p = Number.isInteger(numeric) ? await one<Post>("SELECT * FROM posts WHERE id = ?", [numeric]) : null;
    if (!p) notFound();
    values = { ...p };
  }
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-3xl font-semibold">{numeric ? "Edit post" : "New post"}</h1>
      <div className="card p-7"><EntityForm action={savePostAction} fields={fields} values={values} id={numeric} cancelHref="/admin/posts" /></div>
    </div>
  );
}
