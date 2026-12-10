"use client";

import Link from "next/link";
import { useActionState } from "react";
import { APP_NAME } from "@/lib/app";
import type { AuthState } from "./actions";

type Field = { name: string; label: string; type?: string; autoComplete?: string; placeholder?: string };

export function AuthForm(props: {
  title: string;
  subtitle: string;
  fields: Field[];
  submit: string;
  pending: string;
  action: (prev: AuthState, formData: FormData) => Promise<AuthState>;
  footer: { text: string; linkText: string; href: string };
}) {
  const [state, formAction, isPending] = useActionState(props.action, undefined);
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-2 text-lg font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-brand text-white">↗</span>
          {APP_NAME}
        </div>
        <div className="card p-6">
          <h1 className="text-xl font-semibold">{props.title}</h1>
          <p className="mt-1 text-sm text-muted">{props.subtitle}</p>
          <form action={formAction} className="mt-5 space-y-4">
            {props.fields.map((f) => (
              <div key={f.name}>
                <label className="label" htmlFor={f.name}>
                  {f.label}
                </label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  defaultValue={f.type === "password" ? undefined : state?.values?.[f.name]}
                  required
                  className="input"
                />
              </div>
            ))}
            {state?.error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {state.error}
              </p>
            )}
            <button type="submit" disabled={isPending} className="btn btn-primary w-full">
              {isPending ? props.pending : props.submit}
            </button>
          </form>
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          {props.footer.text}{" "}
          <Link href={props.footer.href} className="font-medium text-brand hover:underline">
            {props.footer.linkText}
          </Link>
        </p>
      </div>
    </main>
  );
}
