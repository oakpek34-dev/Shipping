"use client";

import { useEffect, useState } from "react";
import { money, weightLabel } from "@/lib/format";
import { age, chipColor } from "@/lib/rates";
import { StatusBadge } from "@/components/ui";
import { BulkPanel } from "./bulk-panel";
import { ShipPanel } from "./ship-panel";
import { canShip, type Preset, type WbOrder } from "./types";

const needsWeight = (o: WbOrder) => canShip(o) && !o.weightOz;

export function Workbench(props: {
  header: React.ReactNode;
  orders: WbOrder[];
  presets: Preset[];
  hasShipFrom: boolean;
  initialOpenId: string | null;
  emptyText: string;
}) {
  const { orders } = props;
  // Snapshots, not ids: an order that ships leaves the list, but its panel must stay to show the result.
  const [open, setOpen] = useState<WbOrder | null>(() => orders.find((o) => o.id === props.initialOpenId) ?? null);
  const [sel, setSel] = useState<Map<string, WbOrder>>(new Map());
  const [cursor, setCursor] = useState(0);
  const [onlyBlocked, setOnlyBlocked] = useState(false);

  const blocked = orders.filter(needsWeight).length;
  const visible = onlyBlocked && blocked > 0 ? orders.filter(needsWeight) : orders;
  const fresh = (o: WbOrder) => orders.find((x) => x.id === o.id) ?? o;
  const current = open ? fresh(open) : null;
  const picked = [...sel.values()].map(fresh);
  const at = Math.min(cursor, Math.max(0, visible.length - 1));

  function toggle(o: WbOrder) {
    setSel((prev) => {
      const next = new Map(prev);
      if (next.has(o.id)) next.delete(o.id);
      else next.set(o.id, o);
      return next;
    });
  }
  const allPicked = visible.length > 0 && visible.every((o) => sel.has(o.id));
  const toggleAll = () => setSel(allPicked ? new Map() : new Map(visible.map((o) => [o.id, o])));

  function nextAfter(o: WbOrder): WbOrder | null {
    const i = visible.findIndex((x) => x.id === o.id);
    const rest = visible.filter((x) => x.id !== o.id && canShip(x));
    if (rest.length === 0) return null;
    return visible.slice(i + 1).find((x) => canShip(x)) ?? rest[0];
  }

  // Keep the open order in the address bar so the view can be reloaded or shared.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (open) url.searchParams.set("o", open.id);
    else url.searchParams.delete("o");
    window.history.replaceState(null, "", url);
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      const typing = t.matches("input, textarea, select, [contenteditable]");
      if (e.key === "Escape") {
        if (typing) return t.blur();
        setOpen(null);
        setSel(new Map());
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/") {
        e.preventDefault();
        document.getElementById("order-search")?.focus();
      } else if (e.key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        setCursor(Math.min(at + 1, visible.length - 1));
      } else if (e.key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        setCursor(Math.max(at - 1, 0));
      } else if (e.key === "Enter" && visible[at] && !t.matches("button, a")) {
        e.preventDefault();
        setOpen(visible[at]);
      } else if (e.key === "x" && visible[at]) {
        toggle(visible[at]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    document.querySelector(`[data-row="${at}"]`)?.scrollIntoView({ block: "nearest" });
  }, [at]);

  const showBulk = picked.length > 0;
  // With the panel open the list narrows, so it keeps only the columns needed to pick the next order.
  const narrow = showBulk || current !== null;

  return (
    <div className="lg:flex">
      <div className="min-w-0 flex-1 p-4 lg:p-6">
        {props.header}

        {blocked > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              aria-pressed={onlyBlocked}
              onClick={() => setOnlyBlocked(!onlyBlocked)}
              className={"badge cursor-pointer border px-2.5 py-1 " + (onlyBlocked ? "border-amber-300 bg-amber-100 text-amber-900" : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100")}
            >
              {blocked} need{blocked === 1 ? "s" : ""} a weight
            </button>
            {onlyBlocked && (
              <button type="button" onClick={() => setOnlyBlocked(false)} className="cursor-pointer text-xs font-medium text-muted hover:text-ink">
                Show all
              </button>
            )}
          </div>
        )}

        {visible.length === 0 ? (
          <div className="card mt-3 p-10 text-center text-sm text-muted">{props.emptyText}</div>
        ) : (
          <div className="card mt-3 overflow-x-auto">
            <table className={"w-full text-sm " + (narrow ? "min-w-[560px]" : "min-w-[720px]")}>
              <thead>
                <tr className="border-b border-line text-left text-xs font-medium text-muted">
                  <th className="w-10 py-2 pl-4">
                    <input type="checkbox" aria-label="Select all orders" checked={allPicked} onChange={toggleAll} className="size-4 cursor-pointer accent-[var(--color-brand)]" />
                  </th>
                  <th className="px-3 py-2">Order</th>
                  <th className="px-3 py-2">Age</th>
                  <th className="px-3 py-2">Ship to</th>
                  <th className="px-3 py-2">Items</th>
                  <th className="px-3 py-2">Weight</th>
                  {!narrow && <th className="px-3 py-2 text-right">Total</th>}
                  {!narrow && <th className="py-2 pl-3 pr-4" />}
                </tr>
              </thead>
              <tbody>
                {visible.map((o, i) => {
                  const qty = o.items.reduce((s, it) => s + it.quantity, 0);
                  const a = age(o.orderedAt);
                  const isOpen = !showBulk && current?.id === o.id;
                  const isSel = sel.has(o.id);
                  const label = o.shipments.find((s) => s.status === "PURCHASED");
                  return (
                    <tr
                      key={o.id}
                      data-row={i}
                      onClick={() => {
                        setCursor(i);
                        setOpen(o);
                      }}
                      className={
                        "cursor-pointer border-b border-line last:border-0 " +
                        (isOpen || isSel ? "bg-brand/8" : "hover:bg-canvas") +
                        (i === at ? " shadow-[inset_3px_0_0_var(--color-brand)]" : "")
                      }
                    >
                      <td className="py-2 pl-4" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" aria-label={`Select order ${o.orderNumber}`} checked={isSel} onChange={() => toggle(o)} className="size-4 cursor-pointer accent-[var(--color-brand)]" />
                      </td>
                      <td className="whitespace-nowrap px-3 py-2">
                        <span className="font-semibold">{o.orderNumber}</span>
                        <span className={`badge ml-2 ${chipColor(o.storeName)}`}>{o.storeName}</span>
                      </td>
                      <td className={"px-3 py-2 tabular-nums " + (a.late && canShip(o) ? "font-semibold text-red-700" : "text-muted")} title={a.late && canShip(o) ? "Waiting 2 days or more" : undefined}>
                        {a.label}
                      </td>
                      <td className="max-w-[200px] px-3 py-2">
                        <span className="block truncate">{o.shipName}</span>
                        <span className="block truncate text-xs text-muted">
                          {o.city}, {o.state}
                          {o.requestedService === "Expedited" && <span className="ml-1.5 font-semibold text-violet-700">Expedited</span>}
                        </span>
                      </td>
                      <td className="max-w-[240px] px-3 py-2">
                        <span className="block truncate">
                          <span className="tabular-nums text-muted">{qty} ×</span> {o.items[0]?.name ?? "No items"}
                        </span>
                        {o.items.length > 1 && <span className="text-xs text-muted">+{o.items.length - 1} more SKU{o.items.length > 2 ? "s" : ""}</span>}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2 tabular-nums">{o.weightOz ? weightLabel(o.weightOz) : <span className="text-muted">—</span>}</td>
                      {!narrow && <td className="px-3 py-2 text-right tabular-nums">{money(o.totalCents, o.currency)}</td>}
                      {!narrow && (
                      <td className="py-2 pl-3 pr-4 text-right">
                        {canShip(o) && o.status === "AWAITING_SHIPMENT" ? (
                          needsWeight(o) ? (
                            <span className="btn h-7 border-amber-300 bg-amber-50 px-2.5 text-xs text-amber-900">Add weight</span>
                          ) : (
                            <span className="btn btn-primary h-7 px-3 text-xs">Ship</span>
                          )
                        ) : label ? (
                          <a href={`/labels/batch?ids=${label.id}`} target="_blank" onClick={(e) => e.stopPropagation()} className="btn h-7 px-2.5 text-xs">
                            Print
                          </a>
                        ) : (
                          <StatusBadge status={o.status} />
                        )}
                      </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-3 hidden text-xs text-muted lg:block">
          <Key>↑</Key> <Key>↓</Key> move · <Key>Enter</Key> open · <Key>X</Key> select · <Key>Esc</Key> close · <Key>/</Key> search
        </p>
      </div>

      {(showBulk || current) && (
        <aside aria-label={showBulk ? "Selected orders" : "Order details"} className="fixed inset-0 z-20 overflow-y-auto bg-white lg:sticky lg:top-0 lg:z-0 lg:h-screen lg:w-[440px] lg:shrink-0 lg:border-l lg:border-line">
          {showBulk ? (
            <BulkPanel key={picked.map((o) => o.id).join(",")} orders={picked} hasShipFrom={props.hasShipFrom} onClose={() => setSel(new Map())} />
          ) : (
            current && (
              <ShipPanel
                key={current.id}
                order={current}
                presets={props.presets}
                hasShipFrom={props.hasShipFrom}
                onClose={() => setOpen(null)}
                next={nextAfter(current)}
                onNext={(o) => {
                  setOpen(o);
                  setCursor(Math.max(0, visible.findIndex((x) => x.id === o.id)));
                }}
              />
            )
          )}
        </aside>
      )}
    </div>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium">{children}</kbd>;
}
