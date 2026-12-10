"use client";

import Link from "next/link";
import { useState } from "react";
import { IconCheck, IconClose } from "@/components/icons";
import { money } from "@/lib/format";
import { recommend } from "@/lib/rates";
import { buyLabel, getRates, type QuotedRate } from "../actions";
import { canShip, type WbOrder } from "./types";

type Quote = { rate: QuotedRate; weightOz: number } | { error: string };
type Result = { shipmentId: string; costCents: number } | { error: string };

export function BulkPanel(props: { orders: WbOrder[]; hasShipFrom: boolean; onClose: () => void }) {
  // Work from the orders as they were when selected: bought ones leave the list, but stay here with their result.
  const [orders] = useState(props.orders);
  const shippable = orders.filter(canShip);
  const reprint = orders.flatMap((o) => o.shipments.filter((s) => s.status === "PURCHASED").map((s) => s.id));
  const missing = shippable.filter((o) => !o.weightOz).length;

  const [lb, setLb] = useState("");
  const [oz, setOz] = useState("");
  const [quotes, setQuotes] = useState<Record<string, Quote>>({});
  const [results, setResults] = useState<Record<string, Result>>({});
  const [phase, setPhase] = useState<"idle" | "quoting" | "quoted" | "buying" | "done">("idle");
  const [progress, setProgress] = useState(0);

  const fallbackOz = (Number(lb) || 0) * 16 + (Number(oz) || 0);

  async function quoteAll() {
    setPhase("quoting");
    setProgress(0);
    const next: Record<string, Quote> = {};
    for (const [i, o] of shippable.entries()) {
      const weightOz = o.weightOz || fallbackOz;
      if (!weightOz) next[o.id] = { error: "Needs a weight" };
      else {
        const res = await getRates(o.id, { weightOz });
        const pick = recommend(res.rates, o.requestedService === "Expedited");
        next[o.id] = pick ? { rate: pick.rate, weightOz } : { error: res.errors[0] ?? "No rates available" };
      }
      setProgress(i + 1);
      setQuotes({ ...next });
    }
    setPhase("quoted");
  }

  const ready = shippable.filter((o) => quotes[o.id] && "rate" in quotes[o.id]);
  const total = ready.reduce((sum, o) => sum + (quotes[o.id] as { rate: QuotedRate }).rate.amountCents, 0);

  async function buyAll() {
    setPhase("buying");
    setProgress(0);
    const next: Record<string, Result> = {};
    for (const [i, o] of ready.entries()) {
      const q = quotes[o.id] as { rate: QuotedRate; weightOz: number };
      const res = await buyLabel(o.id, q.rate.accountId, q.rate.ref, { weightOz: q.weightOz });
      next[o.id] = res.shipmentId ? { shipmentId: res.shipmentId, costCents: q.rate.amountCents } : { error: res.error ?? "Could not buy the label" };
      setProgress(i + 1);
      setResults({ ...next });
    }
    setPhase("done");
  }

  const boughtIds = Object.values(results).flatMap((r) => ("shipmentId" in r ? [r.shipmentId] : []));
  const spent = Object.values(results).reduce((s, r) => s + ("costCents" in r ? r.costCents : 0), 0);
  const failed = Object.values(results).filter((r) => "error" in r).length;
  const busy = phase === "quoting" || phase === "buying";

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-white px-5 py-4">
        <h2 className="flex-1 text-lg font-semibold tracking-tight">
          {orders.length} order{orders.length === 1 ? "" : "s"} selected
        </h2>
        <button type="button" onClick={props.onClose} aria-label="Clear selection" className="btn size-8 shrink-0 px-0">
          <IconClose />
        </button>
      </header>

      <div className="flex-1 space-y-4 px-5 py-4">
        {reprint.length > 0 && phase === "idle" && (
          <a href={`/labels/batch?ids=${reprint.join(",")}`} target="_blank" className="btn w-full">
            Print {reprint.length} existing label{reprint.length === 1 ? "" : "s"}
          </a>
        )}

        {shippable.length === 0 && reprint.length === 0 && <p className="text-sm text-muted">None of the selected orders can be shipped from here.</p>}

        {shippable.length > 0 && !props.hasShipFrom && (
          <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
            Add your ship-from address before buying labels.{" "}
            <Link href="/settings" className="font-medium underline">
              Open Settings
            </Link>
          </p>
        )}

        {phase === "done" && (
          <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="flex items-center gap-2 font-semibold text-emerald-900">
              <IconCheck /> {boughtIds.length} label{boughtIds.length === 1 ? "" : "s"} purchased · {money(spent)}
            </p>
            {failed > 0 && <p className="mt-1 text-sm text-red-700">{failed} could not be bought. They are marked below and are still in Ready to ship.</p>}
            {boughtIds.length > 0 && (
              <a href={`/labels/batch?ids=${boughtIds.join(",")}`} target="_blank" className="btn btn-primary mt-3 w-full">
                Print {boughtIds.length} label{boughtIds.length === 1 ? "" : "s"}
              </a>
            )}
          </section>
        )}

        {shippable.length > 0 && props.hasShipFrom && (
          <>
            {missing > 0 && phase === "idle" && (
              <section className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                <p className="text-sm font-medium text-amber-900">
                  {missing} order{missing === 1 ? " has" : "s have"} no weight
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <input aria-label="Pounds for orders without a weight" inputMode="decimal" value={lb} onChange={(e) => setLb(e.target.value)} className="input w-16" placeholder="0" />
                  <span className="text-sm text-amber-900">lb</span>
                  <input aria-label="Ounces for orders without a weight" inputMode="decimal" value={oz} onChange={(e) => setOz(e.target.value)} className="input w-16" placeholder="0" />
                  <span className="text-sm text-amber-900">oz each</span>
                </div>
                <p className="mt-2 text-xs text-amber-900/80">Leave it empty to skip those orders.</p>
              </section>
            )}

            <ul className="divide-y divide-line rounded-lg border border-line">
              {shippable.map((o) => {
                const q = quotes[o.id];
                const r = results[o.id];
                return (
                  <li key={o.id} className="flex items-center gap-3 px-3 py-2 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">
                        {o.orderNumber} <span className="font-normal text-muted">· {o.shipName}</span>
                      </p>
                      <p className={"truncate text-xs " + ((r && "error" in r) || (q && "error" in q) ? "text-red-700" : "text-muted")}>
                        {r && "error" in r
                          ? r.error
                          : r
                            ? "Label purchased"
                            : q && "error" in q
                              ? q.error
                              : q
                                ? `${q.rate.carrier} ${q.rate.service}`
                                : `${o.city}, ${o.state}${o.weightOz ? "" : " · no weight"}`}
                      </p>
                    </div>
                    {r && "shipmentId" in r ? <IconCheck className="text-emerald-600" /> : q && "rate" in q && <span className="font-semibold tabular-nums">{money(q.rate.amountCents, q.rate.currency)}</span>}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>

      {shippable.length > 0 && props.hasShipFrom && phase !== "done" && (
        <footer className="sticky bottom-0 border-t border-line bg-white px-5 py-3">
          {phase === "quoted" && ready.length > 0 && (
            <p className="mb-2 flex justify-between text-sm">
              <span className="text-muted">
                {ready.length} label{ready.length === 1 ? "" : "s"}, best rate for each
                {ready.length < shippable.length ? ` · ${shippable.length - ready.length} skipped` : ""}
              </span>
              <span className="font-semibold tabular-nums">{money(total)}</span>
            </p>
          )}
          {phase === "quoted" && ready.length > 0 ? (
            <button type="button" onClick={buyAll} className="btn btn-primary h-11 w-full text-base">
              Buy {ready.length} label{ready.length === 1 ? "" : "s"} · {money(total)}
            </button>
          ) : (
            <button type="button" disabled={busy} onClick={quoteAll} className="btn btn-primary h-11 w-full text-base">
              {phase === "quoting"
                ? `Getting rates ${progress} of ${shippable.length}…`
                : phase === "buying"
                  ? `Buying ${progress} of ${ready.length}…`
                  : phase === "quoted"
                    ? "Get rates again"
                    : `Get rates for ${shippable.length} order${shippable.length === 1 ? "" : "s"}`}
            </button>
          )}
        </footer>
      )}
    </div>
  );
}
