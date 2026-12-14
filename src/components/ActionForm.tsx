"use client";
import { useActionState, useTransition } from "react";

export type FormState = { error?: string; ok?: string } | null;
type Action = (prev: FormState, data: FormData) => Promise<FormState>;

export function ActionForm({
  action,
  children,
  submitLabel,
  pendingLabel = "Please wait…",
  className = "grid gap-5",
  buttonClass = "btn btn-gold w-full sm:w-auto",
  resetOnOk = false,
}: {
  action: Action;
  children: React.ReactNode;
  submitLabel: string;
  pendingLabel?: string;
  className?: string;
  buttonClass?: string;
  resetOnOk?: boolean;
}) {
  const [state, formAction, isPending] = useActionState(action, null);
  const [, startTransition] = useTransition();
  const pending = isPending;

  return (
    <form
      // Submitting through a transition (instead of the form's action prop) stops React 19
      // from wiping the fields after a failed submit, so people never lose what they typed.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className={className}
      key={resetOnOk && state?.ok ? "sent" : "form"}
    >
      {children}
      {state?.error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{state.error}</p>
      )}
      {state?.ok && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{state.ok}</p>
      )}
      <div>
        <button type="submit" disabled={pending} className={buttonClass}>{pending ? pendingLabel : submitLabel}</button>
      </div>
    </form>
  );
}

export function Field({
  label, name, type = "text", required, defaultValue, placeholder, autoComplete, help, min, max,
}: {
  label: string; name: string; type?: string; required?: boolean; defaultValue?: string | number | null;
  placeholder?: string; autoComplete?: string; help?: string; min?: string | number; max?: string | number;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}{required && <span className="text-gold-600"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} defaultValue={defaultValue ?? ""} placeholder={placeholder} autoComplete={autoComplete} min={min} max={max} className="input" />
      {help && <p className="mt-1.5 text-xs text-navy-500">{help}</p>}
    </div>
  );
}
