export type Address = {
  name: string;
  company?: string | null;
  street1: string;
  street2?: string | null;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string | null;
  email?: string | null;
};

export type Parcel = { weightOz: number; lengthIn?: number | null; widthIn?: number | null; heightIn?: number | null };

export type Rate = {
  /** Opaque reference handed back to buyLabel. Never trusted for price. */
  ref: string;
  carrier: string;
  service: string;
  amountCents: number;
  currency: string;
  deliveryDays: number | null;
};

export type PurchasedLabel = {
  externalId: string | null;
  carrier: string;
  service: string;
  trackingNumber: string;
  trackingUrl: string | null;
  /** Label file hosted by the provider. Null means the app renders the label itself. */
  labelUrl: string | null;
  costCents: number;
  currency: string;
};

export type CredentialField = { name: string; label: string; secret?: boolean; help?: string };

export type ShipRequest = { from: Address; to: Address; parcel: Parcel; reference?: string };

export interface CarrierAdapter {
  key: string;
  name: string;
  description: string;
  credentialFields: CredentialField[];
  /** Throws with a readable message when the credentials do not work. */
  testConnection(creds: Record<string, string>): Promise<void>;
  getRates(creds: Record<string, string>, req: ShipRequest): Promise<Rate[]>;
  buyLabel(creds: Record<string, string>, req: ShipRequest, rateRef: string): Promise<PurchasedLabel>;
  voidLabel(creds: Record<string, string>, externalId: string | null): Promise<void>;
}
