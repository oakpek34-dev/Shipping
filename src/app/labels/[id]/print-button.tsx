"use client";

export function PrintButton({ count = 1 }: { count?: number }) {
  return (
    <button onClick={() => window.print()} className="btn btn-primary whitespace-nowrap">
      {count === 1 ? "Print label" : `Print ${count} labels`}
    </button>
  );
}
