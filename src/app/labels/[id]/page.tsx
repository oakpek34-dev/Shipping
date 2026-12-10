import { Suspense } from "react";
import { redirect } from "next/navigation";

/** Kept so old links keep working; one label is a batch of one. */
export default function LabelPage(props: PageProps<"/labels/[id]">) {
  return (
    <Suspense>
      <Go params={props.params} />
    </Suspense>
  );
}

async function Go({ params }: { params: PageProps<"/labels/[id]">["params"] }): Promise<never> {
  const { id } = await params;
  redirect(`/labels/batch?ids=${encodeURIComponent(id)}`);
}
