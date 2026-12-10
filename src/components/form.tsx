"use client";

import { startTransition, useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/app/(app)/actions";

export function StatefulForm(props: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submit: string;
  pending: string;
  className?: string;
  buttonClassName?: string;
  children?: React.ReactNode;
}) {
  const [state, formAction, isPending] = useActionState(props.action, undefined);
  return (
    <form
      action={formAction}
      // Submitting by hand keeps what the user typed when the server returns an error;
      // a plain form action would reset every field.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className={props.className}
    >
      {props.children}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={isPending} className={props.buttonClassName ?? "btn btn-primary"}>
          {isPending ? props.pending : props.submit}
        </button>
        {state?.error && (
          <p role="alert" className="text-sm text-red-700">
            {state.error}
          </p>
        )}
        {state?.ok && (
          <p role="status" className="text-sm text-emerald-700">
            {state.ok}
          </p>
        )}
      </div>
      {state?.notes && state.notes.length > 0 && (
        <ul className="mt-2 list-disc pl-5 text-xs text-muted">
          {state.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
    </form>
  );
}

export function SubmitButton(props: { children: React.ReactNode; pending?: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={props.className ?? "btn"}>
      {pending && props.pending ? props.pending : props.children}
    </button>
  );
}
