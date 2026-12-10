import { Suspense } from "react";
import { Nav } from "@/components/nav";
import { SubmitButton } from "@/components/form";
import { APP_NAME } from "@/lib/app";
import { requireCtx } from "@/lib/session";
import { logout } from "../(auth)/actions";

async function Account() {
  const ctx = await requireCtx();
  return (
    <div className="flex items-center justify-between gap-3 md:block">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{ctx.org.name}</p>
        <p className="truncate text-xs text-muted">{ctx.user.email}</p>
      </div>
      <form action={logout} className="md:mt-2">
        <SubmitButton className="text-xs font-medium text-muted hover:text-ink cursor-pointer">Sign out</SubmitButton>
      </form>
    </div>
  );
}

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-4 border-b border-line bg-white p-3 md:sticky md:top-0 md:h-screen md:w-56 md:border-b-0 md:border-r md:p-4">
        <div className="flex items-center gap-2 px-1 text-base font-semibold">
          <span className="grid size-7 place-items-center rounded-lg bg-brand text-sm text-white">↗</span>
          {APP_NAME}
        </div>
        <div className="overflow-x-auto">
          <Suspense>
            <Nav />
          </Suspense>
        </div>
        <div className="border-t border-line pt-3 md:mt-auto">
          <Suspense fallback={<div className="h-9" />}>
            <Account />
          </Suspense>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
