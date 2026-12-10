import { Suspense } from "react";
import { StatefulForm, SubmitButton } from "@/components/form";
import { PageHeader, PageSkeleton } from "@/components/ui";
import { db } from "@/lib/db";
import { dateTime } from "@/lib/format";
import { requireCtx } from "@/lib/session";
import { importCsv, loadSampleOrders, removeStore } from "../../actions";

export const metadata = { title: "Selling channels" };

export default function StoresPage() {
  return (
    <>
      <PageHeader title="Selling channels" description="Where your orders come from." />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="text-base font-semibold">Import orders from a CSV</h2>
          <p className="mt-1 text-sm text-muted">
            Works with an order export from any marketplace or cart, including ones nobody integrates with yet. Importing the same file twice never creates duplicates.
          </p>
          <StatefulForm action={importCsv} submit="Import orders" pending="Importing…" className="mt-4 space-y-4">
            <div>
              <label className="label" htmlFor="source">
                Channel name
              </label>
              <input id="source" name="source" className="input" placeholder="Whatnot, Poshmark, wholesale…" required />
            </div>
            <div>
              <label className="label" htmlFor="file">
                CSV file
              </label>
              <input id="file" name="file" type="file" accept=".csv,text/csv" required className="block w-full text-sm file:mr-3 file:h-9 file:cursor-pointer file:rounded-lg file:border file:border-solid file:border-line file:bg-white file:px-3 file:text-sm file:font-medium" />
            </div>
          </StatefulForm>
          <details className="mt-4 text-sm text-muted">
            <summary className="cursor-pointer font-medium text-ink">Which columns does the file need?</summary>
            <p className="mt-2">
              Required: order number, ship name, address 1, city, state, zip. Optional: order date, address 2, country, email, phone, sku, item name, quantity, unit price, weight oz, total, notes. One row per item; rows with the same order number become one order. Common header spellings from other tools are recognized.
            </p>
            <a href="/sample-orders.csv" download className="mt-2 inline-block font-medium text-brand hover:underline">
              Download a sample file
            </a>
          </details>
        </section>

        <section className="card p-5">
          <h2 className="text-base font-semibold">Just looking around?</h2>
          <p className="mt-1 text-sm text-muted">Load twelve sample orders and try rates and labels with the demo carrier. Nothing is sent anywhere.</p>
          <form action={loadSampleOrders} className="mt-4">
            <SubmitButton pending="Loading…">Load sample orders</SubmitButton>
          </form>
        </section>
      </div>

      <h2 className="mb-3 mt-8 text-base font-semibold">Connected channels</h2>
      <Suspense fallback={<PageSkeleton />}>
        <StoreList />
      </Suspense>
    </>
  );
}

async function StoreList() {
  const ctx = await requireCtx();
  const stores = await db.store.findMany({
    where: { organizationId: ctx.org.id },
    include: { _count: { select: { orders: true } } },
    orderBy: { createdAt: "asc" },
  });
  if (stores.length === 0) return <div className="card p-8 text-center text-sm text-muted">No channels yet. Import a CSV above to add your first one.</div>;
  return (
    <ul className="card divide-y divide-line">
      {stores.map((s) => (
        <li key={s.id} className="flex flex-wrap items-center gap-4 px-5 py-3 text-sm">
          <div className="min-w-0 flex-1">
            <p className="font-medium">{s.name}</p>
            <p className="text-xs text-muted">
              {s.channel === "csv" ? "CSV import" : s.channel === "demo" ? "Sample data" : s.channel} · {s._count.orders} order{s._count.orders === 1 ? "" : "s"}
              {s.lastSyncAt ? ` · last import ${dateTime(s.lastSyncAt)} ET` : ""}
            </p>
          </div>
          <details className="relative">
            <summary className="btn btn-danger h-8 list-none">Remove</summary>
            <form action={removeStore} className="card absolute right-0 z-10 mt-2 w-64 p-3 shadow-lg">
              <input type="hidden" name="id" value={s.id} />
              <p className="mb-2 text-xs text-muted">This deletes the channel and its {s._count.orders} orders and labels from this app. It cannot be undone.</p>
              <SubmitButton pending="Removing…" className="btn btn-danger h-8 w-full">
                Delete channel and orders
              </SubmitButton>
            </form>
          </details>
        </li>
      ))}
    </ul>
  );
}
