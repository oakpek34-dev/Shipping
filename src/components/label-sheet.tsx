import type { Address } from "@/lib/carriers/types";
import { weightLabel } from "@/lib/format";

export type LabelData = {
  carrier: string;
  service: string;
  weightOz: number;
  trackingNumber: string;
  from: Address;
  orderNumber: string;
  to: { name: string; company: string | null; street1: string; street2: string | null; city: string; state: string; zip: string };
};

/** A 4 × 6 in sample label. Real carriers supply their own label file instead. */
export function LabelSheet({ s }: { s: LabelData }) {
  // Decorative bars derived from the tracking digits; a sample label carries no scannable barcode.
  const bars = s.trackingNumber.replace(/\D/g, "").split("").map(Number);
  return (
    <div className="label-sheet flex h-[6in] w-[4in] flex-col border-2 border-black bg-white text-black print:border-0">
      <div className="flex items-stretch border-b-2 border-black">
        <div className="grid w-[1.1in] place-items-center border-r-2 border-black text-5xl font-black">{s.service[0]}</div>
        <div className="flex-1 p-2 text-xs leading-4">
          <p className="font-bold uppercase">{s.carrier}</p>
          <p className="uppercase">{s.service}</p>
          <p>{weightLabel(s.weightOz)}</p>
        </div>
      </div>
      <div className="border-b-2 border-black p-2 text-[10px] leading-[14px]">
        <p className="font-semibold">{s.from.company || s.from.name}</p>
        <p>
          {s.from.street1}
          {s.from.street2 ? `, ${s.from.street2}` : ""}
        </p>
        <p>
          {s.from.city}, {s.from.state} {s.from.zip}
        </p>
      </div>
      <div className="flex-1 p-3">
        <p className="text-[10px] font-bold uppercase">Ship to</p>
        <div className="mt-1 text-base font-semibold uppercase leading-6">
          <p>{s.to.name}</p>
          {s.to.company && <p>{s.to.company}</p>}
          <p>{s.to.street1}</p>
          {s.to.street2 && <p>{s.to.street2}</p>}
          <p>
            {s.to.city}, {s.to.state} {s.to.zip}
          </p>
        </div>
      </div>
      <div className="border-y-2 border-black bg-black py-1 text-center text-xs font-bold uppercase tracking-widest text-white" style={{ printColorAdjust: "exact" }}>
        Sample label · not valid postage
      </div>
      <div className="p-3 text-center">
        <div className="mx-auto flex h-[0.8in] items-stretch justify-center gap-px" aria-hidden>
          {bars.flatMap((d, i) => [
            <span key={`a${i}`} className="bg-black" style={{ width: 1 + (d % 4), printColorAdjust: "exact" }} />,
            <span key={`b${i}`} style={{ width: 1 + ((d + i) % 3) }} />,
          ])}
        </div>
        <p className="mt-1 font-mono text-xs">{s.trackingNumber}</p>
        <p className="mt-1 text-[10px]">Order {s.orderNumber}</p>
      </div>
    </div>
  );
}

export const LABEL_PRINT_CSS = `@page { size: 4in 6in; margin: 0 } @media print { .no-print { display: none !important } .label-sheet { break-after: page } }`;
