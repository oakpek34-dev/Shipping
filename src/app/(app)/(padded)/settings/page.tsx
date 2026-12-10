import { Suspense } from "react";
import { StatefulForm } from "@/components/form";
import { PageHeader, PageSkeleton } from "@/components/ui";
import { db } from "@/lib/db";
import { requireCtx } from "@/lib/session";
import { saveShipFrom } from "../../actions";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" />
      <Suspense fallback={<PageSkeleton />}>
        <ShipFromForm />
      </Suspense>
    </>
  );
}

function Field(p: { name: string; label: string; value?: string | null; required?: boolean; className?: string; placeholder?: string; autoComplete?: string }) {
  return (
    <div className={p.className}>
      <label className="label" htmlFor={p.name}>
        {p.label}
      </label>
      <input id={p.name} name={p.name} defaultValue={p.value ?? ""} required={p.required} placeholder={p.placeholder} autoComplete={p.autoComplete} className="input" />
    </div>
  );
}

async function ShipFromForm() {
  const ctx = await requireCtx();
  const a = await db.shipFrom.findFirst({ where: { organizationId: ctx.org.id, isDefault: true } });
  return (
    <section className="card max-w-2xl p-5">
      <h2 className="text-base font-semibold">Ship-from address</h2>
      <p className="mt-1 text-sm text-muted">Printed as the return address and used to quote rates. US addresses only for now.</p>
      <StatefulForm action={saveShipFrom} submit="Save address" pending="Saving…" className="mt-4 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="name" label="Sender name" value={a?.name} required autoComplete="name" />
          <Field name="company" label="Company (optional)" value={a?.company} autoComplete="organization" />
          <Field name="street1" label="Street address" value={a?.street1} required className="sm:col-span-2" autoComplete="address-line1" />
          <Field name="street2" label="Apt, suite, unit (optional)" value={a?.street2} className="sm:col-span-2" autoComplete="address-line2" />
          <Field name="city" label="City" value={a?.city} required autoComplete="address-level2" />
          <div className="grid grid-cols-2 gap-4">
            <Field name="state" label="State" value={a?.state} required placeholder="TX" autoComplete="address-level1" />
            <Field name="zip" label="ZIP" value={a?.zip} required autoComplete="postal-code" />
          </div>
          <Field name="phone" label="Phone (optional)" value={a?.phone} autoComplete="tel" />
        </div>
      </StatefulForm>
    </section>
  );
}
