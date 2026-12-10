import type { CredentialField } from "../carriers/types";

export type NormalizedOrder = {
  externalId: string;
  orderNumber: string;
  status: "AWAITING_PAYMENT" | "AWAITING_SHIPMENT" | "ON_HOLD" | "SHIPPED" | "CANCELLED";
  orderedAt: Date;
  customerName: string;
  customerEmail?: string | null;
  shipTo: {
    name: string;
    company?: string | null;
    street1: string;
    street2?: string | null;
    city: string;
    state: string;
    zip: string;
    country: string;
    phone?: string | null;
  };
  requestedService?: string | null;
  totalCents: number;
  shippingPaidCents: number;
  currency: string;
  notes?: string | null;
  items: { sku?: string | null; name: string; quantity: number; unitPriceCents: number; weightOz?: number | null }[];
};

export type ShippedNotice = { externalOrderId: string; carrier: string; service: string; trackingNumber: string; trackingUrl: string | null };

/**
 * A selling channel. Adding a new marketplace means adding one file that implements this.
 * Channels without an API (or before we build one) still work through CSV import.
 */
export interface ChannelAdapter {
  key: string;
  name: string;
  description: string;
  /** "api": orders sync automatically. "file": user uploads an export. "sample": built-in data. */
  kind: "api" | "file" | "sample";
  credentialFields: CredentialField[];
  testConnection?(creds: Record<string, string>): Promise<void>;
  fetchOrders?(creds: Record<string, string>, since: Date | null): Promise<NormalizedOrder[]>;
  /** Push tracking back to the channel. Omitted when the channel cannot receive it. */
  markShipped?(creds: Record<string, string>, notice: ShippedNotice): Promise<void>;
}
