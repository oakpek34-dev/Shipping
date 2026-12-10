import { randomInt } from "crypto";
import type { CarrierAdapter, Rate, ShipRequest } from "./types";

/**
 * Demo carrier: realistic-looking rates and labels with no account needed.
 * Labels are clearly marked as samples and are not valid postage.
 */
const SERVICES = [
  { code: "ground", carrier: "Demo Post", service: "Ground Saver", base: 425, perLb: 62, days: 5 },
  { code: "priority", carrier: "Demo Post", service: "Priority", base: 790, perLb: 95, days: 3 },
  { code: "express2", carrier: "Demo Express", service: "2-Day", base: 1390, perLb: 160, days: 2 },
  { code: "overnight", carrier: "Demo Express", service: "Overnight", base: 2890, perLb: 310, days: 1 },
];

function quote(req: ShipRequest): Rate[] {
  const lb = Math.max(1, Math.ceil(req.parcel.weightOz / 16));
  // Zone-like spread from the first ZIP digit so rates differ by destination.
  const zone = Math.abs(Number(req.to.zip[0] ?? 0) - Number(req.from.zip[0] ?? 0));
  return SERVICES.filter((s) => s.code !== "ground" || req.parcel.weightOz <= 70 * 16).map((s) => ({
    ref: s.code,
    carrier: s.carrier,
    service: s.service,
    amountCents: Math.round(s.base + s.perLb * (lb - 1) + zone * 38),
    currency: "USD",
    deliveryDays: s.days,
  }));
}

export const demoCarrier: CarrierAdapter = {
  key: "demo",
  name: "Demo carrier",
  description: "Try the full label flow without a carrier account. Labels are samples, not valid postage.",
  credentialFields: [],
  async testConnection() {},
  async getRates(_creds, req) {
    return quote(req);
  },
  async buyLabel(_creds, req, rateRef) {
    const rate = quote(req).find((r) => r.ref === rateRef);
    if (!rate) throw new Error("That rate is no longer available. Get rates again.");
    const tracking = "DEMO" + Array.from({ length: 16 }, () => randomInt(10)).join("");
    return {
      externalId: null,
      carrier: rate.carrier,
      service: rate.service,
      trackingNumber: tracking,
      trackingUrl: null,
      labelUrl: null,
      costCents: rate.amountCents,
      currency: rate.currency,
    };
  },
  async voidLabel() {},
};
