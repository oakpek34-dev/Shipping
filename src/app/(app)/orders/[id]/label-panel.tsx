"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { money } from "@/lib/format";
import { buyLabel, getRates, type QuotedRate } from "../../actions";

type Preset = { id: string; name: string; lengthIn: number; widthIn: number; heightIn: number };

export function LabelPanel(props: { orderId: string; initialWeightOz: number | null; presets: Preset[] }) {
  const init = props.initialWeightOz ?? 0;
  const [lb, setLb] = useState(init ? String(Math.floor(init / 16)) : "");
  const [oz, setOz] = useState(init ? String(Math.round((init % 16) * 10) / 10) : "");
  const [dims, setDims] = useState({ l: "", w: "", h: "" });
  const [rates, setRates] = useState<QuotedRate[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [quoting, startQuote] = useTransition();
  const [buying, setBuying] = useState<string | null>(null);
  const [bought, setBought] = useState<string | null>(null);

  const num = (s: string) => (s.trim() === "" ? null : Number(s));
  const parcel = () => ({
    weightOz: (num(lb) ?? 0) * 16 + (num(oz) ?? 0),
    lengthIn: num(dims.l),
    widthIn: num(dims.w),
    heightIn: num(dims.h),
  });

  function quote() {
    startQuote(async () => {
      const res = await getRates(props.orderId, parcel());
      setRates(res.rates);
      setErrors(res.errors);
    });
  }

  // When the weight is already known, show rates without making the user ask.
  const started = useRef(false);
  useEffect(() => {
    if (init > 0 && !started.current) {
      started.current = true;
      quote();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function buy(rate: QuotedRate) {
    const key = rate.accountId + rate.ref;
    setBuying(key);
    setErrors([]);
    // Open the tab during the click so the browser does not block it as a pop-up.
    const tab = window.open("about:blank", "_blank");
    const res = await buyLabel(props.orderId, rate.accountId, rate.ref, parcel());
    setBuying(null);
    if (res.error || !res.shipmentId) {
      tab?.close();
      setErrors([res.error ?? "Could not buy the label."]);
      return;
    }
    setBought(res.shipmentId);
    if (tab) tab.location.href = `/labels/${res.shipmentId}`;
  }

  if (bought) {
    return (
      <div className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-900">
        <p className="font-medium">Label purchased.</p>
        <a href={`/labels/${bought}`} target="_blank" className="mt-1 inline-block font-medium underline">
          Open label to print
        </a>
      </div>
    );
  }

  const changed = () => setRates(null);
  const cheapest = rates?.[0];
  const fastest = rates?.length ? [...rates].sort((a, b) => (a.deliveryDays ?? 99) - (b.deliveryDays ?? 99) || a.amountCents - b.amountCents)[0] : null;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        quote();
      }}
      className="space-y-4"
    >
      <div>
        <span className="label">Package weight</span>
        <div className="flex items-center gap-2">
          <input aria-label="Pounds" inputMode="decimal" value={lb} onChange={(e) => { setLb(e.target.value); changed(); }} className="input w-20" placeholder="0" />
          <span className="text-sm text-muted">lb</span>
          <input aria-label="Ounces" inputMode="decimal" value={oz} onChange={(e) => { setOz(e.target.value); changed(); }} className="input w-20" placeholder="0" />
          <span className="text-sm text-muted">oz</span>
        </div>
      </div>
      <div>
        <span className="label">Size in inches (optional)</span>
        <div className="flex items-center gap-2">
          {(["l", "w", "h"] as const).map((k, i) => (
            <input
              key={k}
              aria-label={["Length", "Width", "Height"][i]}
              inputMode="decimal"
              value={dims[k]}
              onChange={(e) => { setDims({ ...dims, [k]: e.target.value }); changed(); }}
              className="input w-16"
              placeholder={["L", "W", "H"][i]}
            />
          ))}
          {props.presets.length > 0 && (
            <select
              aria-label="Package preset"
              className="input w-auto"
              defaultValue=""
              onChange={(e) => {
                const p = props.presets.find((x) => x.id === e.target.value);
                if (p) {
                  setDims({ l: String(p.lengthIn), w: String(p.widthIn), h: String(p.heightIn) });
                  changed();
                }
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
      </div>

      {rates === null && (
        <button type="submit" disabled={quoting} className="btn btn-primary w-full">
          {quoting ? "Getting rates…" : "Get rates"}
        </button>
      )}

      {errors.map((e) => (
        <p key={e} role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {e}
        </p>
      ))}

      {rates && rates.length > 0 && (
        <ul className="divide-y divide-line rounded-lg border border-line">
          {rates.map((r) => {
            const key = r.accountId + r.ref;
            return (
              <li key={key} className="flex items-center gap-3 px-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {r.carrier} {r.service}
                  </p>
                  <p className="text-xs text-muted">
                    {r === cheapest && <span className="badge mr-1.5 bg-emerald-50 text-emerald-800">Cheapest</span>}
                    {r === fastest && r !== cheapest && <span className="badge mr-1.5 bg-violet-50 text-violet-800">Fastest</span>}
                    {r.deliveryDays ? `${r.deliveryDays} day${r.deliveryDays === 1 ? "" : "s"}` : "Delivery time not given"} · {r.via}
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{money(r.amountCents, r.currency)}</span>
                <button type="button" disabled={buying !== null} onClick={() => buy(r)} className={"btn h-8 " + (r === cheapest ? "btn-primary" : "")}>
                  {buying === key ? "Buying…" : "Buy label"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </form>
  );
}
