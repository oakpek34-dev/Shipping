import type { ChannelAdapter, NormalizedOrder } from "./types";

const PEOPLE = [
  ["Maya Thompson", "418 Alder St", "Portland", "OR", "97205"],
  ["Daniel Reyes", "2207 W Armitage Ave", "Chicago", "IL", "60647"],
  ["Priya Natarajan", "88 Greenwich St Apt 12C", "New York", "NY", "10006"],
  ["Owen Fitzgerald", "1519 Barton Springs Rd", "Austin", "TX", "78704"],
  ["Hannah Kowalski", "640 Pearl St", "Boulder", "CO", "80302"],
  ["Marcus Bell", "3301 Peachtree Rd NE", "Atlanta", "GA", "30326"],
  ["Sofia Marchetti", "72 Hanover St", "Boston", "MA", "02113"],
  ["Tyler Nguyen", "915 E Pine St", "Seattle", "WA", "98122"],
  ["Grace Okafor", "5400 Biscayne Blvd", "Miami", "FL", "33137"],
  ["Ethan Brooks", "1244 Larimer St", "Denver", "CO", "80204"],
  ["Lena Fischer", "2100 Market St", "San Francisco", "CA", "94114"],
  ["Jamal Carter", "301 Broadway", "Nashville", "TN", "37201"],
] as const;

const PRODUCTS = [
  ["MUG-STONE-12", "Stoneware Mug 12 oz", 2400, 14],
  ["CNDL-CEDAR-8", "Cedar & Smoke Candle 8 oz", 2800, 13],
  ["TOTE-CANVAS-NAT", "Canvas Market Tote", 3200, 9],
  ["TEA-EARL-100", "Earl Grey Loose Leaf 100 g", 1600, 5],
  ["NB-A5-DOT", "A5 Dot Grid Notebook", 1800, 8],
  ["BTL-STEEL-24", "Insulated Bottle 24 oz", 3600, 17],
] as const;

/** Deterministic sample orders so the product can be tried before connecting a real channel. */
function sampleOrders(): NormalizedOrder[] {
  const now = Date.now();
  return PEOPLE.map((p, i) => {
    const picks = [PRODUCTS[i % PRODUCTS.length], ...(i % 3 === 0 ? [PRODUCTS[(i + 2) % PRODUCTS.length]] : [])];
    const items = picks.map((prod, j) => ({
      sku: prod[0],
      name: prod[1],
      quantity: ((i + j) % 3) + 1,
      unitPriceCents: prod[2],
      weightOz: prod[3],
    }));
    const subtotal = items.reduce((sum, it) => sum + it.unitPriceCents * it.quantity, 0);
    const shipping = i % 4 === 0 ? 0 : 695;
    return {
      externalId: `sample-${1001 + i}`,
      orderNumber: `#${1001 + i}`,
      status: i === 10 ? "ON_HOLD" : i === 11 ? "AWAITING_PAYMENT" : "AWAITING_SHIPMENT",
      orderedAt: new Date(now - (i * 5 + 1) * 3_600_000),
      customerName: p[0],
      customerEmail: p[0].toLowerCase().replace(/[^a-z]+/g, ".") + "@example.com",
      shipTo: { name: p[0], street1: p[1], city: p[2], state: p[3], zip: p[4], country: "US" },
      requestedService: i % 5 === 0 ? "Expedited" : "Standard",
      totalCents: subtotal + shipping,
      shippingPaidCents: shipping,
      currency: "USD",
      notes: i === 2 ? "Gift — please leave out the invoice." : null,
      items,
    };
  });
}

export const demoChannel: ChannelAdapter = {
  key: "demo",
  name: "Sample store",
  description: "Twelve sample orders to try the workflow. Nothing is sent anywhere.",
  kind: "sample",
  credentialFields: [],
  async fetchOrders() {
    return sampleOrders();
  },
};
