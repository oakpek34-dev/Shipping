import { STATUS_LABEL } from "@/lib/format";

export function PageHeader(props: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{props.title}</h1>
        {props.description && <p className="mt-1 text-sm text-muted">{props.description}</p>}
      </div>
      {props.children}
    </div>
  );
}

const STATUS_STYLE: Record<string, string> = {
  AWAITING_PAYMENT: "bg-amber-50 text-amber-800",
  AWAITING_SHIPMENT: "bg-blue-50 text-blue-800",
  ON_HOLD: "bg-orange-50 text-orange-800",
  SHIPPED: "bg-emerald-50 text-emerald-800",
  CANCELLED: "bg-slate-100 text-slate-600",
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={`badge ${STATUS_STYLE[status] ?? "bg-slate-100"}`}>{STATUS_LABEL[status] ?? status}</span>;
}

export function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-hidden>
      <div className="h-8 w-48 rounded-lg bg-line" />
      <div className="h-64 rounded-xl bg-line/60" />
    </div>
  );
}
