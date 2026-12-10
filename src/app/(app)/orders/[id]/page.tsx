import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StatefulForm, SubmitButton } from "@/components/form";
import { PageSkeleton, StatusBadge } from "@/components/ui";
import { db } from "@/lib/db";
import { dateTime, money, weightLabel } from "@/lib/format";
import { requireCtx } from "@/lib/session";
import { setOrderStatus, voidLabel } from "../../actions";
import { LabelPanel } from "./label-panel";

export const metadata = { title: "Order" };

export default function OrderPage(props: PageProps<"/orders/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Order params={props.params} />
    </Suspense>
  );
}

function StatusButton(p: { id: string; status: string; children: string; className?: string }) {
  return (
    <form action={setOrderStatus}>
      <input type="hidden" name="id" value={p.id} />
      <input type="hidden" name="status" value={p.status} />
      <SubmitButton className={p.className ?? "btn h-8"}>{p.children}</SubmitButton>
    </form>
  );
}

async function Order({ params }: { params: PageProps<"/orders/[id]">["params"] }) {
  const ctx = await requireCtx();
  const { id } = await params;
  const [order, presets, shipFrom] = await Promise.all([
    db.order.findFirst({
      where: { id, organizationId: ctx.org.id },
      include: { items: true, store: true, shipments: { orderBy: { createdAt: "desc" } } },
    }),
    db.packagePreset.findMany({ where: { organizationId: ctx.org.id }, orderBy: { name: "asc" } }),
    db.shipFrom.findFirst({ where: { organizationId: ctx.org.id, isDefault: true } }),
  ]);
  if (!order) notFound();
  const canShip = order.status === "AWAITING_SHIPMENT" || order.status === "ON_HOLD";

  return (
    <>
      <Link href={`/orders?status=${order.status}`} className="text-sm text-muted hover:text-ink">
        ← Orders
      </Link>
      <div className="mb-6 mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Order {order.orderNumber}</h1>
        <StatusBadge status={order.status} />
        <span className="text-sm text-muted">
          {order.store.name} · {dateTime(order.orderedAt)} ET
        </span>
        <div className="ml-auto flex gap-2">
          {order.status === "AWAITING_SHIPMENT" && <StatusButton id={order.id} status="ON_HOLD">Hold</StatusButton>}
          {order.status === "ON_HOLD" && <StatusButton id={order.id} status="AWAITING_SHIPMENT">Release hold</StatusButton>}
          {canShip && (
            <StatusButton id={order.id} status="CANCELLED" className="btn btn-danger h-8">
              Cancel order
            </StatusButton>
          )}
          {order.status === "CANCELLED" && <StatusButton id={order.id} status="AWAITING_SHIPMENT">Restore</StatusButton>}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <section className="card">
            <h2 className="border-b border-line px-5 py-3 text-sm font-semibold">Items</h2>
            <ul className="divide-y divide-line">
              {order.items.map((it) => (
                <li key={it.id} className="flex items-center gap-4 px-5 py-3 text-sm">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-canvas font-semibold tabular-nums">{it.quantity}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{it.name}</p>
                    <p className="text-xs text-muted">
                      {it.sku ?? "No SKU"}
                      {it.weightOz ? ` · ${weightLabel(it.weightOz)} each` : ""}
                    </p>
                  </div>
                  <span className="tabular-nums text-muted">{money(it.unitPriceCents * it.quantity, order.currency)}</span>
                </li>
              ))}
              {order.items.length === 0 && <li className="px-5 py-3 text-sm text-muted">No line items were imported for this order.</li>}
            </ul>
            <div className="flex justify-between border-t border-line px-5 py-3 text-sm">
              <span className="text-muted">
                Total{order.shippingPaidCents ? ` (customer paid ${money(order.shippingPaidCents, order.currency)} shipping)` : ""}
              </span>
              <span className="font-semibold tabular-nums">{money(order.totalCents, order.currency)}</span>
            </div>
          </section>

          <section className="card p-5 text-sm">
            <h2 className="mb-2 text-sm font-semibold">Ship to</h2>
            <address className="not-italic leading-6">
              {order.shipName}
              {order.shipCompany && <><br />{order.shipCompany}</>}
              <br />
              {order.shipStreet1}
              {order.shipStreet2 && <><br />{order.shipStreet2}</>}
              <br />
              {order.shipCity}, {order.shipState} {order.shipZip}
              {order.shipCountry !== "US" && <><br />{order.shipCountry}</>}
            </address>
            {order.customerEmail && <p className="mt-2 text-muted">{order.customerEmail}</p>}
            {order.requestedService && <p className="mt-2 text-muted">Customer chose: {order.requestedService}</p>}
            {order.notes && <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-amber-900">{order.notes}</p>}
          </section>
        </div>

        <div className="space-y-6">
          {canShip && (
            <section className="card p-5">
              <h2 className="mb-4 text-sm font-semibold">Create label</h2>
              {shipFrom ? (
                <LabelPanel orderId={order.id} initialWeightOz={order.weightOz} presets={presets} />
              ) : (
                <p className="text-sm text-muted">
                  Add your ship-from address first.{" "}
                  <Link href="/settings" className="font-medium text-brand hover:underline">
                    Go to Settings
                  </Link>
                </p>
              )}
            </section>
          )}

          {order.shipments.map((s) => (
            <section key={s.id} className="card p-5 text-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">
                  {s.carrier} {s.service}
                </h2>
                <span className={"badge " + (s.status === "VOIDED" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-800")}>
                  {s.status === "VOIDED" ? "Voided" : "Label purchased"}
                </span>
              </div>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt className="text-muted">Tracking</dt>
                <dd className="font-mono text-xs leading-5">
                  {s.trackingUrl ? (
                    <a href={s.trackingUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                      {s.trackingNumber}
                    </a>
                  ) : (
                    s.trackingNumber
                  )}
                </dd>
                <dt className="text-muted">Cost</dt>
                <dd className="tabular-nums">{money(s.costCents, s.currency)}</dd>
                <dt className="text-muted">Weight</dt>
                <dd>{weightLabel(s.weightOz)}</dd>
                <dt className="text-muted">Created</dt>
                <dd>{dateTime(s.createdAt)} ET</dd>
              </dl>
              {s.channelNotifyError && (
                <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-red-700">Tracking was not sent to {order.store.name}: {s.channelNotifyError}</p>
              )}
              {s.status === "PURCHASED" && (
                <div className="mt-4 flex flex-wrap items-start gap-2">
                  <a href={`/labels/${s.id}`} target="_blank" className="btn btn-primary">
                    Print label
                  </a>
                  <StatefulForm action={voidLabel} submit="Void label" pending="Voiding…" buttonClassName="btn btn-danger">
                    <input type="hidden" name="id" value={s.id} />
                  </StatefulForm>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
