import type { Address, CarrierAdapter, ShipRequest } from "./types";

const BASE = "https://api.easypost.com/v2";

async function call<T>(apiKey: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(BASE + path, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(apiKey + ":").toString("base64"),
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  }).catch(() => {
    throw new Error("Could not reach EasyPost. Check the connection and try again.");
  });
  const json = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
  if (!res.ok) throw new Error(json?.error?.message ?? `EasyPost request failed (${res.status})`);
  return json as T;
}

const addr = (a: Address) => ({
  name: a.name,
  company: a.company ?? undefined,
  street1: a.street1,
  street2: a.street2 ?? undefined,
  city: a.city,
  state: a.state,
  zip: a.zip,
  country: a.country,
  phone: a.phone ?? undefined,
  email: a.email ?? undefined,
});

type EpRate = { id: string; carrier: string; service: string; rate: string; currency: string; delivery_days: number | null };
type EpShipment = {
  id: string;
  rates: EpRate[];
  selected_rate?: EpRate;
  tracking_code?: string;
  postage_label?: { label_url: string };
  tracker?: { public_url?: string };
  messages?: { carrier: string; message: string }[];
};

const cents = (s: string) => Math.round(parseFloat(s) * 100);

export const easypostCarrier: CarrierAdapter = {
  key: "easypost",
  name: "EasyPost",
  description: "USPS, UPS, FedEx, DHL and 100+ carriers through one EasyPost account.",
  credentialFields: [
    { name: "apiKey", label: "API key", secret: true, help: "EasyPost dashboard → API Keys. A test key works for trying things out." },
  ],
  async testConnection(creds) {
    await call(creds.apiKey, "/addresses?page_size=1");
  },
  async getRates(creds, req: ShipRequest) {
    const p = req.parcel;
    const shipment = await call<EpShipment>(creds.apiKey, "/shipments", {
      shipment: {
        to_address: addr(req.to),
        from_address: addr(req.from),
        parcel: {
          weight: p.weightOz,
          ...(p.lengthIn && p.widthIn && p.heightIn ? { length: p.lengthIn, width: p.widthIn, height: p.heightIn } : {}),
        },
        reference: req.reference,
      },
    });
    if (shipment.rates.length === 0) {
      throw new Error(shipment.messages?.map((m) => `${m.carrier}: ${m.message}`).join(" · ") || "No rates returned for this shipment.");
    }
    return shipment.rates.map((r) => ({
      ref: `${shipment.id}|${r.id}`,
      carrier: r.carrier,
      service: r.service.replace(/([a-z])([A-Z0-9])/g, "$1 $2"),
      amountCents: cents(r.rate),
      currency: r.currency,
      deliveryDays: r.delivery_days,
    }));
  },
  async buyLabel(creds, _req, rateRef) {
    const [shipmentId, rateId] = rateRef.split("|");
    if (!shipmentId || !rateId) throw new Error("Invalid rate. Get rates again.");
    const bought = await call<EpShipment>(creds.apiKey, `/shipments/${encodeURIComponent(shipmentId)}/buy`, { rate: { id: rateId } });
    if (!bought.selected_rate || !bought.tracking_code || !bought.postage_label) throw new Error("EasyPost did not return a label.");
    return {
      externalId: bought.id,
      carrier: bought.selected_rate.carrier,
      service: bought.selected_rate.service.replace(/([a-z])([A-Z0-9])/g, "$1 $2"),
      trackingNumber: bought.tracking_code,
      trackingUrl: bought.tracker?.public_url ?? null,
      labelUrl: bought.postage_label.label_url,
      costCents: cents(bought.selected_rate.rate),
      currency: bought.selected_rate.currency,
    };
  },
  async voidLabel(creds, externalId) {
    if (!externalId) throw new Error("Missing shipment reference.");
    await call(creds.apiKey, `/shipments/${encodeURIComponent(externalId)}/refund`, {});
  },
};
