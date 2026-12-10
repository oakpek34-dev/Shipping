import { money } from "./format";

export type RateLike = { amountCents: number; deliveryDays: number | null; currency: string };

/**
 * Picks one rate to put forward and says why, so the user does not have to read the whole list.
 * Cheapest wins unless the customer paid for speed, or a faster service costs at most $1 more.
 */
export function recommend<T extends RateLike>(rates: T[], wantsFast: boolean): { rate: T; reason: string } | null {
  if (rates.length === 0) return null;
  const byPrice = [...rates].sort((a, b) => a.amountCents - b.amountCents);
  const cheapest = byPrice[0];
  if (wantsFast) {
    const quick = byPrice.find((r) => r.deliveryDays !== null && r.deliveryDays <= 2);
    if (quick) {
      return {
        rate: quick,
        reason: quick === cheapest ? "Lowest price, and fast enough for the expedited shipping this customer paid for" : "Cheapest service that arrives within 2 days. This customer paid for expedited shipping",
      };
    }
  }
  const days = cheapest.deliveryDays;
  if (days !== null) {
    const faster = byPrice.find((r) => r !== cheapest && r.deliveryDays !== null && r.deliveryDays < days && r.amountCents - cheapest.amountCents <= 100);
    if (faster) {
      const gain = days - (faster.deliveryDays as number);
      return {
        rate: faster,
        reason: `${gain} day${gain === 1 ? "" : "s"} faster than the cheapest service for ${money(faster.amountCents - cheapest.amountCents, faster.currency)} more`,
      };
    }
  }
  return { rate: cheapest, reason: "Lowest price for this package" };
}

/** Delivery estimate as a weekday and date, counting business days from today. */
export function arrival(deliveryDays: number | null, from = new Date()): string | null {
  if (!deliveryDays) return null;
  const d = new Date(from);
  let left = deliveryDays;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) left--;
  }
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" }).format(d);
}

/** How one rate compares with the recommended one, in plain words. */
export function versus(rate: RateLike, base: RateLike): string {
  const diff = rate.amountCents - base.amountCents;
  const price = diff === 0 ? "Same price" : diff > 0 ? `${money(diff, rate.currency)} more` : `${money(-diff, rate.currency)} less`;
  if (rate.deliveryDays === null || base.deliveryDays === null || rate.deliveryDays === base.deliveryDays) return price;
  const gap = Math.abs(rate.deliveryDays - base.deliveryDays);
  return `${price} · ${gap} day${gap === 1 ? "" : "s"} ${rate.deliveryDays < base.deliveryDays ? "faster" : "slower"}`;
}

export function age(iso: string, now = Date.now()): { label: string; late: boolean } {
  const hours = Math.max(0, (now - new Date(iso).getTime()) / 3_600_000);
  if (hours < 1) return { label: "now", late: false };
  if (hours < 24) return { label: `${Math.floor(hours)}h`, late: false };
  const days = Math.floor(hours / 24);
  return { label: `${days}d`, late: days >= 2 };
}

const CHIP = ["bg-sky-100 text-sky-800", "bg-violet-100 text-violet-800", "bg-amber-100 text-amber-800", "bg-emerald-100 text-emerald-800", "bg-rose-100 text-rose-800", "bg-slate-200 text-slate-700"];

/** Stable colour per name, used for channel and carrier chips. */
export function chipColor(name: string): string {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return CHIP[h % CHIP.length];
}
