import Link from "next/link";
import { Suspense } from "react";
import { PageHeader, PageSkeleton } from "@/components/ui";
import { db } from "@/lib/db";
import { dateTime, money } from "@/lib/format";
import { requireCtx } from "@/lib/session";

export const metadata = { title: "Shipments" };

export default function ShipmentsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Shipments />
    </Suspense>
  );
}

async function Shipments() {
  const ctx = await requireCtx();
  const shipments = await db.shipment.findMany({
    where: { organizationId: ctx.org.id },
    include: { order: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  const spend = shipments.filter((s) => s.status === "PURCHASED").reduce((sum, s) => sum + s.costCents, 0);
  return (
    <>
      <PageHeader title="Shipments" description="Every label you have bought, newest first.">
        {shipments.length > 0 && (
          <p className="text-sm text-muted">
            Label spend shown: <span className="font-semibold text-ink tabular-nums">{money(spend)}</span>
          </p>
        )}
      </PageHeader>
      {shipments.length === 0 ? (
        <div className="card p-10 text-center text-sm text-muted">
          No labels yet. Open an order in{" "}
          <Link href="/orders" className="font-medium text-brand hover:underline">
            Orders
          </Link>{" "}
          and pick a rate.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-medium text-muted">
                <th className="px-4 py-2.5">Order</th>
                <th className="px-4 py-2.5">Ship to</th>
                <th className="px-4 py-2.5">Service</th>
                <th className="px-4 py-2.5">Tracking</th>
                <th className="px-4 py-2.5">Created</th>
                <th className="px-4 py-2.5 text-right">Cost</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {shipments.map((s) => (
                <tr key={s.id} className={"border-b border-line last:border-0 " + (s.status === "VOIDED" ? "text-muted" : "")}>
                  <td className="px-4 py-3 font-medium">
                    <Link href={`/orders/${s.orderId}`} className="text-brand hover:underline">
                      {s.order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{s.order.shipName}</td>
                  <td className="px-4 py-3">
                    {s.carrier} {s.service}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{s.trackingNumber}</td>
                  <td className="whitespace-nowrap px-4 py-3">{dateTime(s.createdAt)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{money(s.costCents, s.currency)}</td>
                  <td className="px-4 py-3 text-right">
                    {s.status === "VOIDED" ? (
                      <span className="badge bg-slate-100 text-slate-600">Voided</span>
                    ) : (
                      <a href={`/labels/${s.id}`} target="_blank" className="btn h-8">
                        Print
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
