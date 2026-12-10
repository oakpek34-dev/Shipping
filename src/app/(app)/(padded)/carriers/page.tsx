import { Suspense } from "react";
import { StatefulForm, SubmitButton } from "@/components/form";
import { PageHeader, PageSkeleton } from "@/components/ui";
import { carriers, getCarrier } from "@/lib/carriers";
import { db } from "@/lib/db";
import { requireCtx } from "@/lib/session";
import { addCarrier, removeCarrier } from "../../actions";

export const metadata = { title: "Carriers" };

export default function CarriersPage() {
  const connectable = carriers.filter((c) => c.credentialFields.length > 0);
  return (
    <>
      <PageHeader title="Carriers" description="Rates from every connected account are compared side by side on each order." />
      <h2 className="mb-3 text-base font-semibold">Connected</h2>
      <Suspense fallback={<PageSkeleton />}>
        <Accounts />
      </Suspense>

      <h2 className="mb-3 mt-8 text-base font-semibold">Add a carrier</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        {connectable.map((c) => (
          <section key={c.key} className="card p-5">
            <h3 className="text-base font-semibold">{c.name}</h3>
            <p className="mt-1 text-sm text-muted">{c.description}</p>
            <StatefulForm action={addCarrier} submit={`Connect ${c.name}`} pending="Checking…" className="mt-4 space-y-4">
              <input type="hidden" name="provider" value={c.key} />
              {c.credentialFields.map((f) => (
                <div key={f.name}>
                  <label className="label" htmlFor={`${c.key}-${f.name}`}>
                    {f.label}
                  </label>
                  <input id={`${c.key}-${f.name}`} name={f.name} type={f.secret ? "password" : "text"} autoComplete="off" required className="input" />
                  {f.help && <p className="mt-1 text-xs text-muted">{f.help}</p>}
                </div>
              ))}
            </StatefulForm>
            <p className="mt-3 text-xs text-muted">We check the key before saving it, and store it encrypted.</p>
          </section>
        ))}
      </div>
    </>
  );
}

async function Accounts() {
  const ctx = await requireCtx();
  const accounts = await db.carrierAccount.findMany({ where: { organizationId: ctx.org.id }, orderBy: { createdAt: "asc" } });
  if (accounts.length === 0) return <div className="card p-8 text-center text-sm text-muted">No carriers connected. Add one below to see rates.</div>;
  return (
    <ul className="card divide-y divide-line">
      {accounts.map((a) => (
        <li key={a.id} className="flex items-center gap-4 px-5 py-3 text-sm">
          <div className="min-w-0 flex-1">
            <p className="font-medium">
              {a.name}
              {a.provider === "demo" && <span className="badge ml-2 bg-amber-50 text-amber-800">Sample labels only</span>}
            </p>
            <p className="text-xs text-muted">{getCarrier(a.provider).description}</p>
          </div>
          <form action={removeCarrier}>
            <input type="hidden" name="id" value={a.id} />
            <SubmitButton pending="Removing…" className="btn btn-danger h-8">
              Remove
            </SubmitButton>
          </form>
        </li>
      ))}
    </ul>
  );
}
