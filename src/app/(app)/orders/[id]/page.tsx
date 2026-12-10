import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireCtx } from "@/lib/session";

/** Orders open in the side panel of the order list; this keeps direct links working. */
export default function OrderPage(props: PageProps<"/orders/[id]">) {
  return (
    <Suspense>
      <Go params={props.params} />
    </Suspense>
  );
}

async function Go({ params }: { params: PageProps<"/orders/[id]">["params"] }): Promise<never> {
  const ctx = await requireCtx();
  const { id } = await params;
  const order = await db.order.findFirst({ where: { id, organizationId: ctx.org.id }, select: { id: true, status: true } });
  if (!order) notFound();
  redirect(`/orders?status=${order.status}&o=${order.id}`);
}
