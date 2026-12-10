import "server-only";
import { db } from "./db";
import type { NormalizedOrder } from "./channels/types";

/**
 * Inserts new orders and refreshes ones that have not shipped yet.
 * Orders we already shipped are left alone so a re-sync never reopens them.
 */
export async function upsertOrders(organizationId: string, storeId: string, orders: NormalizedOrder[]) {
  let created = 0;
  let updated = 0;
  for (const o of orders) {
    const weightOz = o.items.reduce((sum, it) => sum + (it.weightOz ?? 0) * it.quantity, 0) || null;
    const data = {
      orderNumber: o.orderNumber,
      orderedAt: o.orderedAt,
      customerName: o.customerName,
      customerEmail: o.customerEmail ?? null,
      shipName: o.shipTo.name,
      shipCompany: o.shipTo.company ?? null,
      shipStreet1: o.shipTo.street1,
      shipStreet2: o.shipTo.street2 ?? null,
      shipCity: o.shipTo.city,
      shipState: o.shipTo.state,
      shipZip: o.shipTo.zip,
      shipCountry: o.shipTo.country,
      shipPhone: o.shipTo.phone ?? null,
      requestedService: o.requestedService ?? null,
      totalCents: o.totalCents,
      shippingPaidCents: o.shippingPaidCents,
      currency: o.currency,
      notes: o.notes ?? null,
    };
    const items = o.items.map((it) => ({
      sku: it.sku ?? null,
      name: it.name,
      quantity: it.quantity,
      unitPriceCents: it.unitPriceCents,
      weightOz: it.weightOz ?? null,
    }));
    const existing = await db.order.findUnique({ where: { storeId_externalId: { storeId, externalId: o.externalId } } });
    if (!existing) {
      await db.order.create({
        data: { ...data, organizationId, storeId, externalId: o.externalId, status: o.status, weightOz, items: { create: items } },
      });
      created++;
    } else if (existing.status !== "SHIPPED") {
      await db.$transaction([
        db.orderItem.deleteMany({ where: { orderId: existing.id } }),
        db.order.update({
          where: { id: existing.id },
          // Keep a weight the user typed in; only fill it when we had none.
          data: { ...data, status: o.status, weightOz: existing.weightOz ?? weightOz, items: { create: items } },
        }),
      ]);
      updated++;
    }
  }
  return { created, updated };
}
