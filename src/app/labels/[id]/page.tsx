import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import type { Address } from "@/lib/carriers/types";
import { db } from "@/lib/db";
import { weightLabel } from "@/lib/format";
import { requireCtx } from "@/lib/session";
import { PrintButton } from "./print-button";

export const metadata = { title: "Label" };

export default function LabelPage(props: PageProps<"/labels/[id]">) {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-muted">Loading label…</p>}>
      <Label params={props.params} />
    </Suspense>
  );
}

async function Label({ params }: { params: PageProps<"/labels/[id]">["params"] }) {
  const ctx = await requireCtx();
  const { id } = await params;
  const s = await db.shipment.findFirst({ where: { id, organizationId: ctx.org.id }, include: { order: true } });
  if (!s) notFound();
  // Real carriers host their own label file.
  if (s.labelUrl) redirect(s.labelUrl);

  const from = s.fromSnapshot as unknown as Address;
  const o = s.order;
  // Decorative bars derived from the tracking digits; a sample label carries no scannable barcode.
  const bars = s.trackingNumber.replace(/\D/g, "").split("").map(Number);

  return (
    <div className="flex min-h-screen flex-col items-center gap-4 bg-canvas p-6 print:block print:bg-white print:p-0">
      <style>{`@page { size: 4in 6in; margin: 0 } @media print { .no-print { display: none } }`}</style>
      <div className="no-print flex items-center gap-3">
        <PrintButton />
        <p className="text-sm text-muted">Sized for 4 × 6 in label printers. Choose “Actual size” in the print dialog.</p>
      </div>
      <div className="flex h-[6in] w-[4in] flex-col border-2 border-black bg-white text-black print:border-0">
        <div className="flex items-stretch border-b-2 border-black">
          <div className="grid w-[1.1in] place-items-center border-r-2 border-black text-5xl font-black">{s.service[0]}</div>
          <div className="flex-1 p-2 text-xs leading-4">
            <p className="font-bold uppercase">{s.carrier}</p>
            <p className="uppercase">{s.service}</p>
            <p>{weightLabel(s.weightOz)}</p>
          </div>
        </div>
        <div className="border-b-2 border-black p-2 text-[10px] leading-[14px]">
          <p className="font-semibold">{from.company || from.name}</p>
          <p>{from.street1}{from.street2 ? `, ${from.street2}` : ""}</p>
          <p>{from.city}, {from.state} {from.zip}</p>
        </div>
        <div className="flex-1 p-3">
          <p className="text-[10px] font-bold uppercase">Ship to</p>
          <div className="mt-1 text-base font-semibold uppercase leading-6">
            <p>{o.shipName}</p>
            {o.shipCompany && <p>{o.shipCompany}</p>}
            <p>{o.shipStreet1}</p>
            {o.shipStreet2 && <p>{o.shipStreet2}</p>}
            <p>{o.shipCity}, {o.shipState} {o.shipZip}</p>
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
          <p className="mt-1 text-[10px]">Order {o.orderNumber}</p>
        </div>
      </div>
    </div>
  );
}
