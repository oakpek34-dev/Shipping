export type WbShipment = {
  id: string;
  carrier: string;
  service: string;
  trackingNumber: string;
  trackingUrl: string | null;
  costCents: number;
  currency: string;
  status: "PURCHASED" | "VOIDED";
  createdAt: string;
  weightOz: number;
};

export type WbOrder = {
  id: string;
  orderNumber: string;
  status: "AWAITING_PAYMENT" | "AWAITING_SHIPMENT" | "ON_HOLD" | "SHIPPED" | "CANCELLED";
  orderedAt: string;
  storeName: string;
  shipName: string;
  shipCompany: string | null;
  street1: string;
  street2: string | null;
  city: string;
  state: string;
  zip: string;
  country: string;
  email: string | null;
  requestedService: string | null;
  totalCents: number;
  shippingPaidCents: number;
  currency: string;
  weightOz: number | null;
  notes: string | null;
  items: { id: string; name: string; sku: string | null; quantity: number; unitPriceCents: number; weightOz: number | null }[];
  shipments: WbShipment[];
};

export type Preset = { id: string; name: string; lengthIn: number; widthIn: number; heightIn: number };

export const canShip = (o: WbOrder) => o.status === "AWAITING_SHIPMENT" || o.status === "ON_HOLD";
