import type { ChannelAdapter, NormalizedOrder } from "./types";

/** Minimal RFC 4180 parser: quoted fields, escaped quotes, CRLF. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        field += '"';
        i++;
      }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((f) => f.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== "")) rows.push(row);
  return rows;
}

/** Accepted header spellings, so exports from different channels work without editing. */
const ALIASES: Record<string, string[]> = {
  orderNumber: ["order number", "order_number", "order id", "order_id", "order", "name", "order #"],
  orderedAt: ["order date", "order_date", "date", "created at", "created_at", "purchase date"],
  shipName: ["ship name", "ship_name", "recipient", "shipping name", "ship to name", "customer name", "buyer name", "full name"],
  street1: ["address 1", "address1", "street1", "street 1", "shipping address1", "shipping address 1", "ship address 1", "address"],
  street2: ["address 2", "address2", "street2", "street 2", "shipping address2", "shipping address 2", "ship address 2"],
  city: ["city", "shipping city", "ship city"],
  state: ["state", "province", "shipping province", "shipping state", "ship state", "region"],
  zip: ["zip", "postal code", "postal_code", "zip code", "shipping zip", "ship zip", "postcode"],
  country: ["country", "shipping country", "ship country", "country code"],
  email: ["email", "buyer email", "customer email"],
  phone: ["phone", "shipping phone", "ship phone"],
  sku: ["sku", "lineitem sku", "item sku"],
  itemName: ["item name", "item", "product", "lineitem name", "title", "product name", "item title"],
  quantity: ["quantity", "qty", "lineitem quantity"],
  unitPrice: ["unit price", "price", "item price", "lineitem price"],
  weightOz: ["weight oz", "weight_oz", "weight (oz)", "item weight oz"],
  total: ["total", "order total"],
  notes: ["notes", "note", "buyer note", "gift message"],
};

export const CSV_REQUIRED = ["orderNumber", "shipName", "street1", "city", "state", "zip"] as const;

export type CsvResult = { orders: NormalizedOrder[]; errors: string[] };

export function ordersFromCsv(text: string): CsvResult {
  const rows = parseCsv(text);
  if (rows.length < 2) return { orders: [], errors: ["The file has no order rows."] };
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const col: Record<string, number> = {};
  for (const [field, names] of Object.entries(ALIASES)) {
    // "name" means the order number in some exports; never let it also claim shipName.
    const idx = header.findIndex((h, i) => names.includes(h) && !Object.values(col).includes(i));
    if (idx >= 0) col[field] = idx;
  }
  const missing = CSV_REQUIRED.filter((f) => col[f] === undefined);
  if (missing.length) {
    return { orders: [], errors: [`Missing column(s): ${missing.map((m) => ALIASES[m][0]).join(", ")}.`] };
  }
  const get = (row: string[], f: string) => (col[f] === undefined ? "" : (row[col[f]] ?? "").trim());
  const dollars = (s: string) => Math.round((parseFloat(s.replace(/[^0-9.-]/g, "")) || 0) * 100);

  const byNumber = new Map<string, NormalizedOrder>();
  const errors: string[] = [];
  rows.slice(1).forEach((row, i) => {
    const line = i + 2;
    const orderNumber = get(row, "orderNumber");
    if (!orderNumber) return void errors.push(`Row ${line}: no order number, skipped.`);
    let order = byNumber.get(orderNumber);
    if (!order) {
      const need = ["shipName", "street1", "city", "state", "zip"].filter((f) => !get(row, f));
      if (need.length) return void errors.push(`Row ${line}: order ${orderNumber} is missing ${need.join(", ")}, skipped.`);
      const rawDate = get(row, "orderedAt");
      // A bare date has no time zone; pin it to midday UTC so it shows as the same day across the US.
      const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate + "T17:00:00Z" : rawDate);
      order = {
        externalId: orderNumber,
        orderNumber,
        status: "AWAITING_SHIPMENT",
        orderedAt: isNaN(parsed.getTime()) ? new Date() : parsed,
        customerName: get(row, "shipName"),
        customerEmail: get(row, "email") || null,
        shipTo: {
          name: get(row, "shipName"),
          street1: get(row, "street1"),
          street2: get(row, "street2") || null,
          city: get(row, "city"),
          state: get(row, "state").toUpperCase(),
          zip: get(row, "zip"),
          country: (get(row, "country") || "US").toUpperCase(),
          phone: get(row, "phone") || null,
        },
        totalCents: dollars(get(row, "total")),
        shippingPaidCents: 0,
        currency: "USD",
        notes: get(row, "notes") || null,
        items: [],
      };
      byNumber.set(orderNumber, order);
    }
    const itemName = get(row, "itemName") || get(row, "sku");
    if (itemName) {
      order.items.push({
        sku: get(row, "sku") || null,
        name: itemName,
        quantity: Math.max(1, parseInt(get(row, "quantity")) || 1),
        unitPriceCents: dollars(get(row, "unitPrice")),
        weightOz: parseFloat(get(row, "weightOz")) || null,
      });
    }
  });
  const orders = [...byNumber.values()];
  for (const o of orders) {
    if (!o.totalCents) o.totalCents = o.items.reduce((s, it) => s + it.unitPriceCents * it.quantity, 0);
  }
  return { orders, errors };
}

export const csvChannel: ChannelAdapter = {
  key: "csv",
  name: "CSV import",
  description: "Upload an order export from any marketplace or cart, including ones with no integration yet.",
  kind: "file",
  credentialFields: [],
};
