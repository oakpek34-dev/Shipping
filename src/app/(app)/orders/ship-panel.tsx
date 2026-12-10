"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { StatefulForm, SubmitButton } from "@/components/form";
import { IconCheck, IconClose } from "@/components/icons";
import { StatusBadge } from "@/components/ui";
import { money, weightLabel } from "@/lib/format";
import { age, arrival, chipColor, recommend, versus } from "@/lib/rates";
import { buyLabel, getRates, saveShipFrom, setOrderStatus, voidLabel, type QuotedRate } from "../actions";
import { canShip, type Preset, type WbOrder } from "./types";

export function ShipPanel(props: {
  order: WbOrder;
  presets: Preset[];
  hasShipFrom: boolean;
  onClose: () => void;
  next: WbOrder | null;
  onNext: (o: WbOrder) => void;
}) {
  const o = props.order;
  const [bought, setBought] = useState<{ shipmentId: string; rate: QuotedRate } | null>(null);
  const shippable = canShip(o) && !bought;
  const a = age(o.orderedAt);

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-10 flex items-start gap-3 border-b border-line bg-white px-5 py-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight">Order {o.orderNumber}</h2>
            <StatusBadge status={bought ? "SHIPPED" : o.status} />
          </div>
          <p className="mt-0.5 text-xs text-muted">
            <span className={`badge mr-1.5 ${chipColor(o.storeName)}`}>{o.storeName}</span>
            Ordered {a.label === "now" ? "just now" : `${a.label} ago`}
            {o.requestedService ? ` · customer chose ${o.requestedService}` : ""}
          </p>
        </div>
        <button type="button" onClick={props.onClose} aria-label="Close order" className="btn size-8 shrink-0 px-0">
          <IconClose />
        </button>
      </header>

      <div className="flex-1 space-y-5 px-5 py-4">
        {o.notes && <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">{o.notes}</p>}

        <section>
          <h3 className="label">Pack</h3>
          <ul className="divide-y divide-line rounded-lg border border-line">
            {o.items.map((it) => (
              <li key={it.id} className="flex items-center gap-3 px-3 py-2 text-sm">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-canvas font-semibold tabular-nums">{it.quantity}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{it.name}</p>
                  <p className="truncate text-xs text-muted">{it.sku ?? "No SKU"}</p>
                </div>
              </li>
            ))}
            {o.items.length === 0 && <li className="px-3 py-2 text-sm text-muted">No line items were imported for this order.</li>}
          </ul>
        </section>

        <section>
          <h3 className="label">Ship to</h3>
          <address className="text-sm not-italic leading-5">
            <span className="font-medium">{o.shipName}</span>
            {o.shipCompany && <>, {o.shipCompany}</>}
            <br />
            {o.street1}
            {o.street2 && <>, {o.street2}</>}
            <br />
            {o.city}, {o.state} {o.zip}
            {o.country !== "US" && <> · {o.country}</>}
          </address>
        </section>

        {bought && (
          <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="flex items-center gap-2 font-semibold text-emerald-900">
              <IconCheck /> Label purchased · {money(bought.rate.amountCents, bought.rate.currency)}
            </p>
            <p className="mt-1 text-sm text-emerald-900/80">
              {bought.rate.carrier} {bought.rate.service}. The label opened in a new tab.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {props.next && (
                <button type="button" autoFocus onClick={() => props.onNext(props.next!)} className="btn btn-primary">
                  Next order: {props.next.orderNumber}
                </button>
              )}
              <a href={`/labels/batch?ids=${bought.shipmentId}`} target="_blank" className="btn">
                Print again
              </a>
            </div>
          </section>
        )}

        {shippable &&
          (props.hasShipFrom ? (
            <Rater order={o} presets={props.presets} onBought={setBought} />
          ) : (
            <section className="rounded-xl border border-line p-4">
              <h3 className="text-sm font-semibold">Where do you ship from?</h3>
              <p className="mt-1 text-sm text-muted">Carriers need it to quote a price. You only enter this once.</p>
              <StatefulForm action={saveShipFrom} submit="Save and see rates" pending="Saving…" className="mt-3 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input name="name" aria-label="Sender or business name" placeholder="Sender or business name" required className="input col-span-2" autoComplete="organization" />
                  <input name="street1" aria-label="Street address" placeholder="Street address" required className="input col-span-2" autoComplete="address-line1" />
                  <input name="city" aria-label="City" placeholder="City" required className="input col-span-2" autoComplete="address-level2" />
                  <input name="state" aria-label="State" placeholder="State (TX)" required maxLength={2} className="input" autoComplete="address-level1" />
                  <input name="zip" aria-label="ZIP code" placeholder="ZIP" required className="input" autoComplete="postal-code" />
                </div>
              </StatefulForm>
            </section>
          ))}

        {o.shipments.map((s) => (
          <section key={s.id} className="rounded-xl border border-line p-4 text-sm">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold">
                {s.carrier} {s.service}
              </h3>
              <span className={"badge " + (s.status === "VOIDED" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-800")}>{s.status === "VOIDED" ? "Voided" : "Label purchased"}</span>
            </div>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              <dt className="text-muted">Tracking</dt>
              <dd className="break-all font-mono text-xs leading-5">
                {s.trackingUrl ? (
                  <a href={s.trackingUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                    {s.trackingNumber}
                  </a>
                ) : (
                  s.trackingNumber
                )}
              </dd>
              <dt className="text-muted">Cost</dt>
              <dd className="tabular-nums">
                {money(s.costCents, s.currency)} · {weightLabel(s.weightOz)}
              </dd>
            </dl>
            {s.status === "PURCHASED" && (
              <div className="mt-3 flex flex-wrap items-start gap-2">
                <a href={`/labels/batch?ids=${s.id}`} target="_blank" className="btn btn-primary">
                  Print label
                </a>
                <StatefulForm action={voidLabel} submit="Void label" pending="Voiding…" buttonClassName="btn btn-danger">
                  <input type="hidden" name="id" value={s.id} />
                </StatefulForm>
              </div>
            )}
          </section>
        ))}
      </div>

      {!bought && o.status !== "SHIPPED" && (
        <footer className="flex flex-wrap gap-2 border-t border-line px-5 py-3">
          {o.status === "AWAITING_SHIPMENT" && <StatusButton id={o.id} status="ON_HOLD" label="Hold" />}
          {o.status === "ON_HOLD" && <StatusButton id={o.id} status="AWAITING_SHIPMENT" label="Release hold" />}
          {canShip(o) && <StatusButton id={o.id} status="CANCELLED" label="Cancel order" danger />}
          {o.status === "CANCELLED" && <StatusButton id={o.id} status="AWAITING_SHIPMENT" label="Restore order" />}
          {o.status === "AWAITING_PAYMENT" && <p className="text-sm text-muted">Waiting for the customer’s payment. It moves to Ready to ship on the next import.</p>}
        </footer>
      )}
    </div>
  );
}

function StatusButton(p: { id: string; status: string; label: string; danger?: boolean }) {
  return (
    <form action={setOrderStatus}>
      <input type="hidden" name="id" value={p.id} />
      <input type="hidden" name="status" value={p.status} />
      <SubmitButton className={"btn h-8 text-xs " + (p.danger ? "btn-danger" : "")}>{p.label}</SubmitButton>
    </form>
  );
}

function Rater(props: { order: WbOrder; presets: Preset[]; onBought: (b: { shipmentId: string; rate: QuotedRate }) => void }) {
  const o = props.order;
  const init = o.weightOz ?? 0;
  const [lb, setLb] = useState(init ? String(Math.floor(init / 16)) : "");
  const [oz, setOz] = useState(init ? String(Math.round((init % 16) * 10) / 10) : "");
  const [dims, setDims] = useState({ l: "", w: "", h: "" });
  const [rates, setRates] = useState<QuotedRate[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [quoting, setQuoting] = useState(false);
  const [buying, setBuying] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const num = (s: string) => (s.trim() === "" || isNaN(Number(s)) ? null : Number(s));
  const weightOz = (num(lb) ?? 0) * 16 + (num(oz) ?? 0);
  const parcel = { weightOz, lengthIn: num(dims.l), widthIn: num(dims.w), heightIn: num(dims.h) };
  const parcelKey = JSON.stringify(parcel);

  // Rates follow the package: quote as soon as there is a weight, and again shortly after it changes.
  // The previous list stays on screen while the new one loads, so nothing jumps while typing.
  const request = useRef(0);
  const first = useRef(true);
  useEffect(() => {
    if (weightOz <= 0) return;
    const wait = first.current ? 0 : 600;
    first.current = false;
    const timer = setTimeout(async () => {
      const id = ++request.current;
      setQuoting(true);
      const res = await getRates(o.id, JSON.parse(parcelKey));
      if (id !== request.current) return;
      setRates(res.rates);
      setErrors(res.errors);
      setQuoting(false);
    }, wait);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parcelKey]);

  async function buy(rate: QuotedRate) {
    setBuying(rate.accountId + rate.ref);
    setErrors([]);
    // Open the tab during the click so the browser does not block it as a pop-up.
    const tab = window.open("about:blank", "_blank");
    const res = await buyLabel(o.id, rate.accountId, rate.ref, parcel);
    setBuying(null);
    if (res.error || !res.shipmentId) {
      tab?.close();
      setErrors([res.error ?? "Could not buy the label."]);
      return;
    }
    if (tab) tab.location.href = `/labels/batch?ids=${res.shipmentId}`;
    props.onBought({ shipmentId: res.shipmentId, rate });
  }

  const pick = rates ? recommend(rates, o.requestedService === "Expedited") : null;
  const others = pick && rates ? rates.filter((r) => r !== pick.rate) : [];
  const shown = showAll ? others : others.slice(0, 2);
  const stale = quoting && rates !== null;

  return (
    <section>
      <h3 className="label">Package</h3>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
        <input aria-label="Pounds" inputMode="decimal" value={lb} onChange={(e) => setLb(e.target.value)} className="input w-16" placeholder="0" autoFocus={!init} />
        <span className="text-sm text-muted">lb</span>
        <input aria-label="Ounces" inputMode="decimal" value={oz} onChange={(e) => setOz(e.target.value)} className="input w-16" placeholder="0" />
        <span className="mr-2 text-sm text-muted">oz</span>
        {(["l", "w", "h"] as const).map((k, i) => (
          <input
            key={k}
            aria-label={["Length in inches", "Width in inches", "Height in inches"][i]}
            inputMode="decimal"
            value={dims[k]}
            onChange={(e) => setDims({ ...dims, [k]: e.target.value })}
            className="input w-14"
            placeholder={["L", "W", "H"][i]}
          />
        ))}
        <span className="text-sm text-muted">in</span>
        {props.presets.length > 0 && (
          <select
            aria-label="Saved package"
            className="input w-auto"
            defaultValue=""
            onChange={(e) => {
              const p = props.presets.find((x) => x.id === e.target.value);
              if (p) setDims({ l: String(p.lengthIn), w: String(p.widthIn), h: String(p.heightIn) });
            }}
          >
            <option value="">Saved package…</option>
            {props.presets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        )}
      </div>
      {!init && weightOz <= 0 && <p className="mt-2 text-sm text-muted">Enter the packed weight to see prices. Size is optional.</p>}

      {errors.map((e) => (
        <p key={e} role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {e}
          {e.includes("carrier") && (
            <>
              {" "}
              <Link href="/carriers" className="font-medium underline">
                Connect a carrier
              </Link>
            </>
          )}
        </p>
      ))}

      {quoting && rates === null && <p className="mt-4 text-sm text-muted">Getting rates…</p>}

      {pick && (
        <div className={"mt-4 transition-opacity " + (stale ? "opacity-50" : "")} aria-busy={stale}>
          <div className="rounded-xl border-2 border-brand bg-brand/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">Recommended</p>
            <div className="mt-1 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold">
                  {pick.rate.carrier} {pick.rate.service}
                </p>
                <p className="text-sm text-muted">{arrivalText(pick.rate)}</p>
              </div>
              <p className="text-2xl font-semibold tabular-nums tracking-tight">{money(pick.rate.amountCents, pick.rate.currency)}</p>
            </div>
            <p className="mt-2 text-sm">{pick.reason}.</p>
            <button type="button" disabled={buying !== null || stale} onClick={() => buy(pick.rate)} className="btn btn-primary mt-3 h-11 w-full text-base">
              {buying === pick.rate.accountId + pick.rate.ref ? "Buying…" : `Buy label · ${money(pick.rate.amountCents, pick.rate.currency)}`}
            </button>
            {pick.rate.via === "Demo carrier" && <p className="mt-2 text-center text-xs text-muted">Demo carrier: a sample label, no charge.</p>}
          </div>

          {others.length > 0 && (
            <>
              <h3 className="label mt-4">Other services</h3>
              <ul className="divide-y divide-line rounded-lg border border-line">
                {shown.map((r) => (
                  <li key={r.accountId + r.ref} className="flex items-center gap-3 px-3 py-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {r.carrier} {r.service}
                      </p>
                      <p className="text-xs text-muted">
                        {arrival(r.deliveryDays) ?? "Delivery time not given"} · {versus(r, pick.rate)}
                      </p>
                    </div>
                    <span className="text-sm font-semibold tabular-nums">{money(r.amountCents, r.currency)}</span>
                    <button type="button" disabled={buying !== null || stale} onClick={() => buy(r)} className="btn h-8 px-3 text-xs">
                      {buying === r.accountId + r.ref ? "Buying…" : "Buy"}
                    </button>
                  </li>
                ))}
              </ul>
              {others.length > 2 && (
                <button type="button" onClick={() => setShowAll(!showAll)} className="mt-2 cursor-pointer text-sm font-medium text-brand hover:underline">
                  {showAll ? "Show fewer" : `Show all ${others.length} other services`}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}

function arrivalText(r: { deliveryDays: number | null }) {
  const day = arrival(r.deliveryDays);
  return day ? `Arrives ${day} if shipped today` : "Delivery time not given";
}
