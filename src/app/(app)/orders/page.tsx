import Link from "next/link";
import { Suspense } from "react";
import type { OrderStatus, Prisma } from "@prisma/client";
import { SubmitButton } from "@/components/form";
import { IconSearch } from "@/components/icons";
import { PageSkeleton } from "@/components/ui";
import { db } from "@/lib/db";
import { money, STATUS_LABEL } from "@/lib/format";
import { requireCtx } from "@/lib/session";
import { loadSampleOrders } from "../actions";
import type { WbOrder } from "./types";
import { Workbench } from "./workbench";

export const metadata = { title: "Orders" };

const TABS: OrderStatus[] = ["AWAITING_SHIPMENT", "ON_HOLD", "AWAITING_PAYMENT", "SHIPPED", "CANCELLED"];

export default function OrdersPage(props: PageProps<"/orders">) {
  return (
    <Suspense
      fallback={
        <div className="p-4 lg:p-8">
          <PageSkeleton />
        </div>
      }
    >
      <Orders searchParams={props.searchParams} />
    </Suspense>
  );
}

/** Midnight today in US Eastern time, as an instant. */
function startOfTodayET() {
  const now = new Date();
  const et = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
  const offset = now.getTime() - et.getTime();
  et.setHours(0, 0, 0, 0);
  return new Date(et.getTime() + offset);
}

async function Orders({ searchParams }: { searchParams: PageProps<"/orders">["searchParams"] }) {
  const ctx = await requireCtx();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const status = TABS.find((t) => t === sp.status) ?? "AWAITING_SHIPMENT";
  const openId = typeof sp.o === "string" ? sp.o : null;
  const org = { organizationId: ctx.org.id };

  const search: Prisma.OrderWhereInput = q
    ? {
        OR: [
          { orderNumber: { contains: q, mode: "insensitive" } },
          { shipName: { contains: q, mode: "insensitive" } },
          { customerEmail: { contains: q, mode: "insensitive" } },
          { shipCity: { contains: q, mode: "insensitive" } },
          { shipZip: { startsWith: q } },
          { shipments: { some: { trackingNumber: { contains: q, mode: "insensitive" } } } },
          { items: { some: { OR: [{ sku: { contains: q, mode: "insensitive" } }, { name: { contains: q, mode: "insensitive" } }] } } },
        ],
      }
    : {};
  const include = { items: true, store: true, shipments: { orderBy: { createdAt: "desc" as const } } };
  const today = startOfTodayET();

  const [rows, counts, shipFrom, total, presets, todayShip] = await Promise.all([
    db.order.findMany({ where: { ...org, status, ...search }, include, orderBy: { orderedAt: status === "SHIPPED" ? "desc" : "asc" }, take: 200 }),
    db.order.groupBy({ by: ["status"], where: { ...org, ...search }, _count: true }),
    db.shipFrom.findFirst({ where: { ...org, isDefault: true } }),
    db.order.count({ where: org }),
    db.packagePreset.findMany({ where: org, orderBy: { name: "asc" } }),
    db.shipment.aggregate({ where: { ...org, status: "PURCHASED", createdAt: { gte: today } }, _count: true, _sum: { costCents: true } }),
  ]);
  // A direct link to an order outside the first page still opens it.
  if (openId && !rows.some((r) => r.id === openId)) {
    const extra = await db.order.findFirst({ where: { ...org, id: openId, status }, include });
    if (extra) rows.unshift(extra);
  }

  const orders: WbOrder[] = rows.map((o) => ({
    id: o.id,
    orderNumber: o.orderNumber,
    status: o.status,
    orderedAt: o.orderedAt.toISOString(),
    storeName: o.store.name,
    shipName: o.shipName,
    shipCompany: o.shipCompany,
    street1: o.shipStreet1,
    street2: o.shipStreet2,
    city: o.shipCity,
    state: o.shipState,
    zip: o.shipZip,
    country: o.shipCountry,
    email: o.customerEmail,
    requestedService: o.requestedService,
    totalCents: o.totalCents,
    shippingPaidCents: o.shippingPaidCents,
    currency: o.currency,
    weightOz: o.weightOz,
    notes: o.notes,
    items: o.items.map((it) => ({ id: it.id, name: it.name, sku: it.sku, quantity: it.quantity, unitPriceCents: it.unitPriceCents, weightOz: it.weightOz })),
    shipments: o.shipments.map((s) => ({
      id: s.id,
      carrier: s.carrier,
      service: s.service,
      trackingNumber: s.trackingNumber,
      trackingUrl: s.trackingUrl,
      costCents: s.costCents,
      currency: s.currency,
      status: s.status,
      createdAt: s.createdAt.toISOString(),
      weightOz: s.weightOz,
    })),
  }));

  const countOf = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const tabHref = (s: string) => `/orders?status=${s}${q ? `&q=${encodeURIComponent(q)}` : ""}`;

  const header = (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-xl font-semibold tracking-tight">Orders</h1>
        <form action="/orders" className="relative ml-auto w-full sm:w-80">
          <input type="hidden" name="status" value={status} />
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input id="order-search" name="q" defaultValue={q} placeholder="Search order, name, city, SKU, tracking" aria-label="Search orders" className="input pl-9" />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-line px-1.5 text-[10px] text-muted sm:block">/</kbd>
        </form>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Ready to ship" value={String(countOf("AWAITING_SHIPMENT"))} tone="brand" />
        <Stat label="On hold" value={String(countOf("ON_HOLD"))} />
        <Stat label="Shipped today" value={String(todayShip._count)} />
        <Stat label="Label spend today" value={money(todayShip._sum.costCents ?? 0)} />
      </dl>

      {total === 0 && (
        <section className="card mt-4 flex flex-wrap items-center gap-4 p-5" aria-label="Getting started">
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold">Bring in your first orders</h2>
            <p className="mt-1 text-sm text-muted">Import a CSV from any channel, or load sample orders and try the whole flow with the demo carrier. Nothing is sent anywhere.</p>
          </div>
          <form action={loadSampleOrders}>
            <SubmitButton pending="Loading…" className="btn btn-primary">
              Load sample orders
            </SubmitButton>
          </form>
          <Link href="/stores" className="btn">
            Import a CSV
          </Link>
        </section>
      )}

      <div className="mt-4 flex gap-1 overflow-x-auto border-b border-line">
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
    </>
  );

  return (
    <Workbench
      key={status + q}
      header={header}
      orders={orders}
      presets={presets.map((p) => ({ id: p.id, name: p.name, lengthIn: p.lengthIn, widthIn: p.widthIn, heightIn: p.heightIn }))}
      hasShipFrom={!!shipFrom}
      initialOpenId={openId}
      emptyText={q ? `No ${STATUS_LABEL[status].toLowerCase()} orders match “${q}”.` : total === 0 ? "Orders you import will show up here." : `No orders are ${STATUS_LABEL[status].toLowerCase()}.`}
    />
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "brand" }) {
  return (
    <div className="card px-4 py-3">
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className={"mt-0.5 text-2xl font-semibold tabular-nums tracking-tight " + (tone === "brand" ? "text-brand" : "")}>{value}</dd>
    </div>
  );
}
