import Link from "next/link";
import { Suspense } from "react";
import type { OrderStatus, Prisma } from "@prisma/client";
import { SubmitButton } from "@/components/form";
import { PageHeader, PageSkeleton, StatusBadge } from "@/components/ui";
import { db } from "@/lib/db";
import { money, shortDate, STATUS_LABEL } from "@/lib/format";
import { requireCtx } from "@/lib/session";
import { loadSampleOrders } from "../actions";

export const metadata = { title: "Orders" };

const TABS: OrderStatus[] = ["AWAITING_SHIPMENT", "ON_HOLD", "AWAITING_PAYMENT", "SHIPPED", "CANCELLED"];

export default function OrdersPage(props: PageProps<"/orders">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Orders searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Orders({ searchParams }: { searchParams: PageProps<"/orders">["searchParams"] }) {
  const ctx = await requireCtx();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const status = TABS.find((t) => t === sp.status) ?? "AWAITING_SHIPMENT";

  const search: Prisma.OrderWhereInput = q
    ? {
        OR: [
          { orderNumber: { contains: q, mode: "insensitive" } },
          { shipName: { contains: q, mode: "insensitive" } },
          { customerEmail: { contains: q, mode: "insensitive" } },
          { items: { some: { OR: [{ sku: { contains: q, mode: "insensitive" } }, { name: { contains: q, mode: "insensitive" } }] } } },
        ],
      }
    : {};

  const [orders, counts, shipFrom, total] = await Promise.all([
    db.order.findMany({
      where: { organizationId: ctx.org.id, status, ...search },
      include: { items: true, store: true },
      orderBy: { orderedAt: status === "SHIPPED" ? "desc" : "asc" },
      take: 200,
    }),
    db.order.groupBy({ by: ["status"], where: { organizationId: ctx.org.id, ...search }, _count: true }),
    db.shipFrom.findFirst({ where: { organizationId: ctx.org.id, isDefault: true } }),
    db.order.count({ where: { organizationId: ctx.org.id } }),
  ]);
  const countOf = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const tabHref = (s: string) => `/orders?status=${s}${q ? `&q=${encodeURIComponent(q)}` : ""}`;

  return (
    <>
      <PageHeader title="Orders" description="Oldest first, so nothing ships late.">
        <form action="/orders" className="flex gap-2">
          <input type="hidden" name="status" value={status} />
          <input name="q" defaultValue={q} placeholder="Search order, name, SKU…" aria-label="Search orders" className="input w-64" />
          <button className="btn">Search</button>
        </form>
      </PageHeader>

      {(total === 0 || !shipFrom) && <Setup hasOrders={total > 0} hasShipFrom={!!shipFrom} />}

      <div className="mb-3 flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map((t) => (
          <Link
            key={t}
            href={tabHref(t)}
            aria-current={t === status ? "page" : undefined}
            className={
              "-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium " +
              (t === status ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink")
            }
          >
            {STATUS_LABEL[t]} <span className="ml-1 text-xs tabular-nums opacity-70">{countOf(t)}</span>
          </Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="card p-10 text-center text-sm text-muted">
          {q ? `No ${STATUS_LABEL[status].toLowerCase()} orders match “${q}”.` : `No orders are ${STATUS_LABEL[status].toLowerCase()}.`}
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-medium text-muted">
                <th className="px-4 py-2.5">Order</th>
                <th className="px-4 py-2.5">Ordered</th>
                <th className="px-4 py-2.5">Ship to</th>
                <th className="px-4 py-2.5">Items</th>
                <th className="px-4 py-2.5">Channel</th>
                <th className="px-4 py-2.5 text-right">Total</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const qty = o.items.reduce((s, it) => s + it.quantity, 0);
                return (
                  <tr key={o.id} className="border-b border-line last:border-0 hover:bg-canvas/60">
                    <td className="px-4 py-3 font-medium">
                      <Link href={`/orders/${o.id}`} className="text-brand hover:underline">
                        {o.orderNumber}
                      </Link>
                      {o.requestedService === "Expedited" && <span className="badge ml-2 bg-violet-50 text-violet-800">Expedited</span>}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">{shortDate(o.orderedAt)}</td>
                    <td className="px-4 py-3">
                      {o.shipName}
                      <span className="block text-xs text-muted">
                        {o.shipCity}, {o.shipState}
                      </span>
                    </td>
                    <td className="max-w-[260px] px-4 py-3">
                      <span className="block truncate">{o.items[0]?.name ?? "—"}</span>
                      <span className="text-xs text-muted">
                        {qty} item{qty === 1 ? "" : "s"}
                        {o.items.length > 1 ? ` · ${o.items.length} SKUs` : ""}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted">{o.store.name}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{money(o.totalCents, o.currency)}</td>
                    <td className="px-4 py-3 text-right">
                      {o.status === "AWAITING_SHIPMENT" ? (
                        <Link href={`/orders/${o.id}`} className="btn btn-primary h-8">
                          Ship
                        </Link>
                      ) : (
                        <StatusBadge status={o.status} />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function Step(p: { done: boolean; n: number; title: string; text: string; children?: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={
          "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold " +
          (p.done ? "bg-emerald-100 text-emerald-800" : "bg-brand/10 text-brand")
        }
      >
        {p.done ? "✓" : p.n}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{p.title}</p>
        <p className="text-sm text-muted">{p.text}</p>
        {!p.done && <div className="mt-2 flex flex-wrap gap-2">{p.children}</div>}
      </div>
    </li>
  );
}

function Setup({ hasOrders, hasShipFrom }: { hasOrders: boolean; hasShipFrom: boolean }) {
  return (
    <section className="card mb-6 p-5" aria-label="Getting started">
      <h2 className="text-base font-semibold">Print your first label</h2>
      <ol className="mt-4 space-y-4">
        <Step done={hasShipFrom} n={1} title="Add your ship-from address" text="Carriers need it to quote rates.">
          <Link href="/settings" className="btn btn-primary h-8">
            Add address
          </Link>
        </Step>
        <Step done={hasOrders} n={2} title="Bring in orders" text="Import a CSV from any channel, or load sample orders to look around.">
          <Link href="/stores" className="btn btn-primary h-8">
            Import orders
          </Link>
          <form action={loadSampleOrders}>
            <SubmitButton pending="Loading…" className="btn h-8">
              Load sample orders
            </SubmitButton>
          </form>
        </Step>
        <Step done={false} n={3} title="Open an order and pick a rate" text="A demo carrier is already connected, so you can try the full flow before adding your own.">
          <Link href="/carriers" className="btn h-8">
            Connect a carrier
          </Link>
        </Step>
      </ol>
    </section>
  );
}
