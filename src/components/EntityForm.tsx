"use client";
import Link from "next/link";
import { ActionForm, type FormState } from "./ActionForm";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "checkbox" | "select" | "number";
  options?: { value: string; label: string }[];
  rows?: number;
  help?: string;
  required?: boolean;
  mono?: boolean;
};

type Action = (prev: FormState, data: FormData) => Promise<FormState>;

export function EntityForm({
  action, fields, values, id, cancelHref,
}: {
  action: Action; fields: FieldDef[]; values: Record<string, string | number | null>; id?: number; cancelHref: string;
}) {
  return (
    <ActionForm action={action} submitLabel={id ? "Save changes" : "Create"} pendingLabel="Saving…" buttonClass="btn btn-gold">
      {id ? <input type="hidden" name="id" value={id} /> : null}
      <div className="grid gap-5">
        {fields.map((f) => {
          const v = values[f.name] ?? "";
          if (f.type === "checkbox") {
            return (
              <label key={f.name} className="flex items-center gap-3 rounded-xl border border-navy-100 bg-navy-50/50 px-4 py-3">
                <input type="checkbox" name={f.name} defaultChecked={Boolean(Number(v))} className="h-5 w-5 rounded border-navy-300 accent-[#b8893f]" />
                <span className="text-sm font-semibold">{f.label}{f.help && <span className="block text-xs font-normal text-navy-500">{f.help}</span>}</span>
              </label>
            );
          }
          return (
            <div key={f.name}>
              <label htmlFor={f.name} className="label">{f.label}{f.required && <span className="text-gold-600"> *</span>}</label>
              {f.type === "textarea" ? (
                <textarea id={f.name} name={f.name} rows={f.rows || 5} defaultValue={String(v)} required={f.required} className={`input ${f.mono ? "font-mono text-[0.82rem]" : ""}`} />
              ) : f.type === "select" ? (
                <select id={f.name} name={f.name} defaultValue={String(v)} className="input">
                  {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <input id={f.name} name={f.name} type={f.type === "number" ? "number" : "text"} defaultValue={String(v)} required={f.required} className="input" />
              )}
              {f.help && <p className="mt-1.5 text-xs text-navy-500">{f.help}</p>}
            </div>
          );
        })}
      </div>
      <Link href={cancelHref} className="-mt-2 text-sm font-semibold text-navy-600 underline underline-offset-4">Cancel</Link>
    </ActionForm>
  );
}
