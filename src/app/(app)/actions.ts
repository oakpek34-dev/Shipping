"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { getCarrier } from "@/lib/carriers";
import type { Address, Parcel } from "@/lib/carriers/types";
import { getChannel } from "@/lib/channels";
import { ordersFromCsv } from "@/lib/channels/csv";
import { decryptJson, encryptJson } from "@/lib/crypto";
import { db } from "@/lib/db";
import { upsertOrders } from "@/lib/orders";
import { requireCtx } from "@/lib/session";

export type FormState = { error?: string; ok?: string; notes?: string[] } | undefined;

const message = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong. Try again.");

/* ---------- Stores & order import ---------- */

async function findOrCreateStore(organizationId: string, channel: string, name: string) {
  const existing = await db.store.findFirst({ where: { organizationId, channel, name } });
  return existing ?? db.store.create({ data: { organizationId, channel, name } });
}

export async function loadSampleOrders() {
  const ctx = await requireCtx();
  const channel = getChannel("demo");
  const store = await findOrCreateStore(ctx.org.id, "demo", channel.name);
  await upsertOrders(ctx.org.id, store.id, await channel.fetchOrders!({}, null));
  await db.store.update({ where: { id: store.id }, data: { lastSyncAt: new Date(), lastSyncError: null } });
  refresh();
}

export async function importCsv(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await requireCtx();
  const source = String(formData.get("source") ?? "").trim().slice(0, 60);
  const file = formData.get("file");
  if (!source) return { error: "Name the channel these orders came from (for example: Whatnot)." };
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a CSV file to import." };
  if (file.size > 5_000_000) return { error: "That file is over 5 MB. Split it into smaller files." };

  const { orders, errors } = ordersFromCsv(await file.text());
  if (orders.length === 0) return { error: errors[0] ?? "No orders found in that file.", notes: errors.slice(1, 6) };

  const store = await findOrCreateStore(ctx.org.id, "csv", source);
  const { created, updated } = await upsertOrders(ctx.org.id, store.id, orders);
  await db.store.update({ where: { id: store.id }, data: { lastSyncAt: new Date(), lastSyncError: null } });
  refresh();
  const skipped = orders.length - created - updated;
  return {
    ok: `Imported ${created} new order${created === 1 ? "" : "s"}` +
      (updated ? `, updated ${updated}` : "") +
      (skipped ? `, left ${skipped} already-shipped unchanged` : "") + ".",
    notes: errors.slice(0, 5),
  };
}

export async function removeStore(formData: FormData) {
  const ctx = await requireCtx();
  await db.store.deleteMany({ where: { id: String(formData.get("id")), organizationId: ctx.org.id } });
  refresh();
}

/* ---------- Ship-from address ---------- */

const shipFromSchema = z.object({
  name: z.string().trim().min(1, "Enter a sender name."),
  company: z.string().trim().optional(),
  street1: z.string().trim().min(1, "Enter a street address."),
  street2: z.string().trim().optional(),
  city: z.string().trim().min(1, "Enter a city."),
  state: z.string().trim().toUpperCase().regex(/^[A-Z]{2}$/, "Use the 2-letter state code, like TX."),
  zip: z.string().trim().regex(/^\d{5}(-\d{4})?$/, "Enter a 5-digit ZIP code."),
  phone: z.string().trim().optional(),
});

export async function saveShipFrom(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await requireCtx();
  const parsed = shipFromSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;
  const data = { ...d, company: d.company || null, street2: d.street2 || null, phone: d.phone || null, label: "Main", country: "US" };
  const current = await db.shipFrom.findFirst({ where: { organizationId: ctx.org.id, isDefault: true } });
  if (current) await db.shipFrom.update({ where: { id: current.id }, data });
  else await db.shipFrom.create({ data: { ...data, organizationId: ctx.org.id, isDefault: true } });
  refresh();
  return { ok: "Ship-from address saved." };
}

/* ---------- Carrier accounts ---------- */

export async function addCarrier(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await requireCtx();
  let adapter;
  try {
    adapter = getCarrier(String(formData.get("provider")));
  } catch (e) {
    return { error: message(e) };
  }
  const creds: Record<string, string> = {};
  for (const f of adapter.credentialFields) {
    const v = String(formData.get(f.name) ?? "").trim();
    if (!v) return { error: `Enter your ${adapter.name} ${f.label.toLowerCase()}.` };
    creds[f.name] = v;
  }
  try {
    await adapter.testConnection(creds);
  } catch (e) {
    return { error: `${adapter.name} rejected those details: ${message(e)}` };
  }
  await db.carrierAccount.create({
    data: { organizationId: ctx.org.id, provider: adapter.key, name: adapter.name, credentialsEnc: encryptJson(creds) },
  });
  refresh();
  return { ok: `${adapter.name} connected.` };
}

export async function removeCarrier(formData: FormData) {
  const ctx = await requireCtx();
  await db.carrierAccount.deleteMany({ where: { id: String(formData.get("id")), organizationId: ctx.org.id } });
  refresh();
}

/* ---------- Orders ---------- */

const MANUAL_STATUS = new Set(["AWAITING_SHIPMENT", "ON_HOLD", "CANCELLED"]);

export async function setOrderStatus(formData: FormData) {
  const ctx = await requireCtx();
  const status = String(formData.get("status"));
  if (!MANUAL_STATUS.has(status)) return;
  // Shipped orders only change through voiding their label.
  await db.order.updateMany({
    where: { id: String(formData.get("id")), organizationId: ctx.org.id, status: { not: "SHIPPED" } },
    data: { status: status as "AWAITING_SHIPMENT" | "ON_HOLD" | "CANCELLED" },
  });
  refresh();
}

/* ---------- Rates & labels ---------- */

const parcelSchema = z.object({
  weightOz: z.number().positive("Enter the package weight.").max(2400, "Weight must be 150 lb or less."),
  lengthIn: z.number().positive().max(108).nullable().optional(),
  widthIn: z.number().positive().max(108).nullable().optional(),
  heightIn: z.number().positive().max(108).nullable().optional(),
});

export type QuotedRate = {
  accountId: string;
  ref: string;
  carrier: string;
  service: string;
  amountCents: number;
  currency: string;
  deliveryDays: number | null;
  via: string;
};

async function shipContext(orgId: string, orderId: string) {
  const [order, from] = await Promise.all([
    db.order.findFirst({ where: { id: orderId, organizationId: orgId }, include: { store: true } }),
    db.shipFrom.findFirst({ where: { organizationId: orgId, isDefault: true } }),
  ]);
  if (!order) throw new Error("Order not found.");
  if (!from) throw new Error("Add your ship-from address in Settings first.");
  const fromAddr: Address = { name: from.name, company: from.company, street1: from.street1, street2: from.street2, city: from.city, state: from.state, zip: from.zip, country: from.country, phone: from.phone };
  const toAddr: Address = { name: order.shipName, company: order.shipCompany, street1: order.shipStreet1, street2: order.shipStreet2, city: order.shipCity, state: order.shipState, zip: order.shipZip, country: order.shipCountry, phone: order.shipPhone, email: order.customerEmail };
  return { order, fromAddr, toAddr };
}

export async function getRates(orderId: string, parcelInput: Parcel): Promise<{ rates: QuotedRate[]; errors: string[] }> {
  const ctx = await requireCtx();
  try {
    const parsed = parcelSchema.safeParse(parcelInput);
    if (!parsed.success) return { rates: [], errors: [parsed.error.issues[0].message] };
    const parcel = parsed.data;
    const { order, fromAddr, toAddr } = await shipContext(ctx.org.id, orderId);
    await db.order.update({ where: { id: order.id }, data: { weightOz: parcel.weightOz } });

    const accounts = await db.carrierAccount.findMany({ where: { organizationId: ctx.org.id, active: true } });
    if (accounts.length === 0) return { rates: [], errors: ["Connect a carrier account to see rates."] };

    const errors: string[] = [];
    const results = await Promise.all(
      accounts.map(async (acct) => {
        try {
          const adapter = getCarrier(acct.provider);
          const rates = await adapter.getRates(decryptJson(acct.credentialsEnc), { from: fromAddr, to: toAddr, parcel, reference: order.orderNumber });
          return rates.map((r) => ({ ...r, accountId: acct.id, via: acct.name }));
        } catch (e) {
          errors.push(`${acct.name}: ${message(e)}`);
          return [];
        }
      }),
    );
    return { rates: results.flat().sort((a, b) => a.amountCents - b.amountCents), errors };
  } catch (e) {
    return { rates: [], errors: [message(e)] };
  }
}

export async function buyLabel(
  orderId: string,
  accountId: string,
  rateRef: string,
  parcelInput: Parcel,
): Promise<{ shipmentId?: string; error?: string }> {
  const ctx = await requireCtx();
  const parsed = parcelSchema.safeParse(parcelInput);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const parcel = parsed.data;

  let claimed = false;
  try {
    const { order, fromAddr, toAddr } = await shipContext(ctx.org.id, orderId);
    const account = await db.carrierAccount.findFirst({ where: { id: accountId, organizationId: ctx.org.id, active: true } });
    if (!account) return { error: "That carrier account is no longer connected." };

    // Claim the order first so a double click or a second tab cannot buy two labels.
    const claim = await db.order.updateMany({
      where: { id: order.id, organizationId: ctx.org.id, status: { in: ["AWAITING_SHIPMENT", "ON_HOLD"] } },
      data: { status: "SHIPPED" },
    });
    if (claim.count === 0) return { error: "This order already has a label or is not ready to ship." };
    claimed = true;

    const adapter = getCarrier(account.provider);
    const creds = decryptJson<Record<string, string>>(account.credentialsEnc);
    const label = await adapter.buyLabel(creds, { from: fromAddr, to: toAddr, parcel, reference: order.orderNumber }, rateRef);

    const shipment = await db.shipment.create({
      data: {
        organizationId: ctx.org.id,
        orderId: order.id,
        carrierAccountId: account.id,
        provider: account.provider,
        carrier: label.carrier,
        service: label.service,
        trackingNumber: label.trackingNumber,
        trackingUrl: label.trackingUrl,
        labelUrl: label.labelUrl,
        externalId: label.externalId,
        costCents: label.costCents,
        currency: label.currency,
        weightOz: parcel.weightOz,
        lengthIn: parcel.lengthIn ?? null,
        widthIn: parcel.widthIn ?? null,
        heightIn: parcel.heightIn ?? null,
        fromSnapshot: fromAddr,
      },
    });
    claimed = false; // label exists; the order stays shipped from here on

    // Tell the selling channel. A failure here never loses the label; it is recorded for retry.
    const channel = getChannel(order.store.channel);
    if (channel.markShipped) {
      try {
        await channel.markShipped(decryptJson(order.store.credentialsEnc), {
          externalOrderId: order.externalId,
          carrier: label.carrier,
          service: label.service,
          trackingNumber: label.trackingNumber,
          trackingUrl: label.trackingUrl,
        });
        await db.shipment.update({ where: { id: shipment.id }, data: { channelNotifiedAt: new Date() } });
      } catch (e) {
        await db.shipment.update({ where: { id: shipment.id }, data: { channelNotifyError: message(e) } });
      }
    }
    refresh();
    return { shipmentId: shipment.id };
  } catch (e) {
    if (claimed) {
      await db.order.updateMany({ where: { id: orderId, organizationId: ctx.org.id }, data: { status: "AWAITING_SHIPMENT" } });
    }
    return { error: message(e) };
  }
}

export async function voidLabel(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await requireCtx();
  const shipment = await db.shipment.findFirst({
    where: { id: String(formData.get("id")), organizationId: ctx.org.id, status: "PURCHASED" },
    include: { carrierAccount: true },
  });
  if (!shipment) return { error: "That label was already voided." };
  try {
    if (shipment.carrierAccount) {
      await getCarrier(shipment.provider).voidLabel(decryptJson(shipment.carrierAccount.credentialsEnc), shipment.externalId);
    } else if (shipment.provider !== "demo") {
      return { error: "The carrier account for this label was removed, so it cannot be voided from here." };
    }
  } catch (e) {
    return { error: `Could not void the label: ${message(e)}` };
  }
  await db.shipment.update({ where: { id: shipment.id }, data: { status: "VOIDED" } });
  const remaining = await db.shipment.count({ where: { orderId: shipment.orderId, status: "PURCHASED" } });
  if (remaining === 0) {
    await db.order.updateMany({ where: { id: shipment.orderId, status: "SHIPPED" }, data: { status: "AWAITING_SHIPMENT" } });
  }
  refresh();
  return { ok: "Label voided. The order is back in Ready to ship." };
}
