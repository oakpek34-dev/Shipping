import { Suspense } from "react";
import { LABEL_PRINT_CSS, LabelSheet } from "@/components/label-sheet";
import type { Address } from "@/lib/carriers/types";
import { db } from "@/lib/db";
import { requireCtx } from "@/lib/session";
import { PrintButton } from "../[id]/print-button";

export const metadata = { title: "Labels" };

export default function LabelsPage(props: PageProps<"/labels/batch">) {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-muted">Loading labels…</p>}>
      <Labels searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Labels({ searchParams }: { searchParams: PageProps<"/labels/batch">["searchParams"] }) {
  const ctx = await requireCtx();
  const sp = await searchParams;
  const ids = (typeof sp.ids === "string" ? sp.ids : "").split(",").filter(Boolean).slice(0, 250);
  const found = await db.shipment.findMany({
    where: { id: { in: ids }, organizationId: ctx.org.id, status: "PURCHASED" },
    include: { order: true },
  });
  // Print in the order the labels were asked for, which is the order on screen.
  const shipments = ids.flatMap((id) => found.filter((s) => s.id === id));
  const ours = shipments.filter((s) => !s.labelUrl);
  const hosted = shipments.filter((s) => s.labelUrl);

  if (shipments.length === 0) return <p className="p-8 text-sm text-muted">No printable labels found. Voided labels cannot be printed.</p>;

  return (
    <div className="flex min-h-screen flex-col items-center gap-4 bg-canvas p-6 print:block print:bg-white print:p-0">
      <style>{LABEL_PRINT_CSS}</style>
      <div className="no-print flex max-w-xl flex-col items-center gap-3 text-center">
        {ours.length > 0 && (
          <div className="flex items-center gap-3">
            <PrintButton count={ours.length} />
            <p className="text-left text-sm text-muted">Sized for 4 × 6 in label printers. Choose “Actual size” in the print dialog.</p>
          </div>
        )}
        {hosted.length > 0 && (
          <div className="card w-full p-4 text-left text-sm">
            <p className="font-medium">
              {hosted.length} label{hosted.length === 1 ? "" : "s"} from your carrier
            </p>
            <ul className="mt-2 space-y-1">
              {hosted.map((s) => (
                <li key={s.id}>
                  <a href={s.labelUrl!} target="_blank" rel="noreferrer" className="font-medium text-brand hover:underline">
                    Order {s.order.orderNumber} · {s.carrier} {s.service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {ours.map((s) => (
        <LabelSheet
          key={s.id}
          s={{
            carrier: s.carrier,
            service: s.service,
            weightOz: s.weightOz,
            trackingNumber: s.trackingNumber,
            from: s.fromSnapshot as unknown as Address,
            orderNumber: s.order.orderNumber,
            to: { name: s.order.shipName, company: s.order.shipCompany, street1: s.order.shipStreet1, street2: s.order.shipStreet2, city: s.order.shipCity, state: s.order.shipState, zip: s.order.shipZip },
          }}
        />
      ))}
    </div>
  );
}
